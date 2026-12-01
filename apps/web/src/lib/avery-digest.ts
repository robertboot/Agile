import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";

/**
 * The weekly state-of-the-funnel digest Avery works from.
 *
 * Composed from the portal, so nobody is ever asked to report a number the
 * portal already holds. Read-only: it writes nothing and decides nothing.
 */

/** A provider sitting at a stage longer than this is worth chasing. */
export const STALLED_AFTER_DAYS = 14;

const dayssince = (iso: string | null): number =>
  iso ? Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000) : 0;

export interface DigestRep {
  repId: string;
  name: string;
  stalled: { practice: string; days: number; stage: string }[];
  movedThisWeek: string[];
  providerCount: number;
  orderCount: number;
}

export interface Digest {
  generatedAt: string;
  stalledTotal: number;
  oldestStalledDays: number;
  onboardedTotal: number;
  untrainedReps: string[];
  reps: DigestRep[];
}

export async function buildAveryDigest(): Promise<Digest> {
  const db = createAdminClient();
  const since = new Date(Date.now() - 7 * 86_400_000).toISOString();

  const [{ data: reps }, { data: providers }, { data: orders }, { data: details }] =
    await Promise.all([
      db
        .from("profiles")
        .select("id, display_name")
        .eq("role", "rep")
        .eq("status", "active")
        .is("deleted_at", null),
      db
        .from("providers")
        .select("id, rep_id, practice_name, approved, mednecessity_status, created_at, updated_at")
        .is("deleted_at", null),
      db
        .from("orders")
        .select("id, rep_id, created_at")
        .is("deleted_at", null),
      db.from("rep_details").select("profile_id, training_completed_at"),
    ]);

  const trainedBy = new Map(
    (details ?? []).map((d) => [d.profile_id as string, Boolean(d.training_completed_at)]),
  );

  const out: DigestRep[] = [];
  let stalledTotal = 0;
  let oldestStalledDays = 0;
  const onboardedTotal = (providers ?? []).filter(
    (p) => p.mednecessity_status === "onboarded",
  ).length;

  for (const rep of reps ?? []) {
    const mine = (providers ?? []).filter((p) => p.rep_id === rep.id);
    const stalled = mine
      // Not yet able to order, and sitting long enough to be worth a chase.
      .filter((p) => p.mednecessity_status !== "onboarded")
      .map((p) => ({
        practice: p.practice_name as string,
        days: dayssince(p.created_at as string),
        stage: p.approved ? "awaiting MedNecessity" : "awaiting approval",
      }))
      .filter((p) => p.days >= STALLED_AFTER_DAYS)
      .sort((a, b) => b.days - a.days);

    stalledTotal += stalled.length;
    oldestStalledDays = Math.max(oldestStalledDays, stalled[0]?.days ?? 0);

    const moved: string[] = [];
    for (const p of mine) {
      if ((p.updated_at as string) > since && p.mednecessity_status === "onboarded") {
        moved.push(`${p.practice_name} is onboarded and can order`);
      }
    }
    const newOrders = (orders ?? []).filter(
      (o) => o.rep_id === rep.id && (o.created_at as string) > since,
    ).length;
    if (newOrders > 0) moved.push(`${newOrders} new order${newOrders === 1 ? "" : "s"}`);

    out.push({
      repId: rep.id as string,
      name: rep.display_name as string,
      stalled,
      movedThisWeek: moved,
      providerCount: mine.length,
      orderCount: (orders ?? []).filter((o) => o.rep_id === rep.id).length,
    });
  }

  return {
    generatedAt: new Date().toISOString(),
    stalledTotal,
    oldestStalledDays,
    onboardedTotal,
    untrainedReps: (reps ?? [])
      .filter((r) => !trainedBy.get(r.id as string))
      .map((r) => r.display_name as string),
    reps: out.sort((a, b) => b.stalled.length - a.stalled.length),
  };
}

/** The digest as a Slack message. Written for Avery to act on, not to admire. */
export function digestToSlack(d: Digest): string {
  const lines: string[] = [];
  lines.push(`*Funnel check* — ${new Date(d.generatedAt).toDateString()}`);
  lines.push(
    `${d.stalledTotal} provider${d.stalledTotal === 1 ? "" : "s"} stalled ${STALLED_AFTER_DAYS}+ days` +
      (d.oldestStalledDays ? ` (oldest ${d.oldestStalledDays}d)` : "") +
      ` · ${d.onboardedTotal} able to order`,
  );
  if (d.untrainedReps.length > 0) {
    lines.push(`:warning: Not trained yet: ${d.untrainedReps.join(", ")}`);
  }
  lines.push("");

  for (const r of d.reps) {
    if (r.stalled.length === 0 && r.movedThisWeek.length === 0) continue;
    lines.push(`*${r.name}* — ${r.providerCount} providers, ${r.orderCount} orders`);
    for (const m of r.movedThisWeek) lines.push(`  :white_check_mark: ${m}`);
    for (const s of r.stalled.slice(0, 5)) {
      lines.push(`  :hourglass: ${s.practice} — ${s.days}d, ${s.stage}`);
    }
    if (r.stalled.length > 5) lines.push(`  …and ${r.stalled.length - 5} more`);
    lines.push("");
  }

  const quiet = d.reps.filter((r) => r.stalled.length === 0 && r.movedThisWeek.length === 0);
  if (quiet.length > 0) {
    lines.push(`_Nothing waiting on: ${quiet.map((r) => r.name).join(", ")}_`);
  }
  return lines.join("\n");
}
