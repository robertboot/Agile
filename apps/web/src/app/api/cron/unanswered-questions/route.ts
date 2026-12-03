import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { postToThread, sendSlackMessage } from "@/lib/integrations/slack";

export const runtime = "nodejs";

/** A rep question older than this with no reply gets chased. */
const CHASE_AFTER_MINUTES = 20;

/**
 * Chase rep questions nobody answered.
 *
 * Reps are told they get a reply in minutes. When one is missed there is
 * nothing in the system that notices, so the question just sits — which is
 * exactly what happened to Stefon's. This re-pings in the original thread so
 * the nudge lands where the answer belongs.
 */
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: "CRON_SECRET not set" }, { status: 503 });
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = createAdminClient();
  const cutoff = new Date(Date.now() - CHASE_AFTER_MINUTES * 60_000).toISOString();
  const { data: open } = await db
    .from("rep_questions")
    .select("id, question, created_at, slack_ts, profiles:rep_id(display_name), stitch_messages(id)")
    .eq("status", "pending")
    .eq("dismissed", false)
    .lt("created_at", cutoff)
    .order("created_at");

  // Answered means someone actually replied, not merely that it was seen.
  const unanswered = (open ?? []).filter(
    (q) => ((q.stitch_messages as unknown as { id: string }[]) ?? []).length === 0,
  );
  if (unanswered.length === 0) return NextResponse.json({ ok: true, chased: 0 });

  const supportId = process.env.SLACK_SUPPORT_USER_ID;
  const mention = supportId ? `<@${supportId}> ` : "";
  let chased = 0;

  for (const q of unanswered) {
    const who = (q.profiles as unknown as { display_name: string } | null)?.display_name ?? "A rep";
    const mins = Math.round((Date.now() - new Date(q.created_at as string).getTime()) / 60_000);
    const text = `${mention}:hourglass_flowing_sand: *${who}* is still waiting — asked ${mins} min ago, no reply yet.`;

    // Nudge in the original thread so the answer lands in the right place; if
    // that message is gone, fall back to the channel so it is not lost.
    const posted = q.slack_ts
      ? await postToThread(text, q.slack_ts as string)
      : await sendSlackMessage(`${text}\n> ${q.question}`);
    if (posted.ok) chased += 1;
  }

  return NextResponse.json({ ok: true, chased, open: unanswered.length });
}
