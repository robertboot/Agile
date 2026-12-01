import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { buildAveryDigest, digestToSlack } from "@/lib/avery-digest";
import { sendSlackMessage } from "@/lib/integrations/slack";

export const runtime = "nodejs";

/**
 * Weekly funnel digest, posted to Slack for Avery to work from.
 *
 * Runs on a schedule so it keeps happening whether or not anyone remembers.
 * Vercel sends an Authorization header carrying CRON_SECRET; without that
 * secret set the route refuses outright rather than becoming a public
 * endpoint that leaks the pipeline.
 */
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "CRON_SECRET not set" }, { status: 503 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const digest = await buildAveryDigest();
  const posted = await sendSlackMessage(digestToSlack(digest));

  return NextResponse.json({
    ok: posted.ok,
    stalled: digest.stalledTotal,
    onboarded: digest.onboardedTotal,
    untrained: digest.untrainedReps.length,
    slackError: posted.ok ? undefined : posted.error,
  });
}
