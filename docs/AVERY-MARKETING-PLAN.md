# Avery → Rep Activation Plan

Owner: Robert · Executed by: Avery · Drafted from portal data, 2026-12-01

---

## 1. What the data actually says

Pulled from the live portal, not assumptions:

| | Count |
|---|---|
| Reps on the books | 12 (7 active, 5 suspended) |
| Reps who have signed ≥1 provider | 3 |
| Reps who have **ever** produced an order | **1** — Reed Bales, currently **suspended** |
| Providers signed | 35 |
| Providers through MedNecessity onboarding | **3** |
| Providers stuck at `awaiting` | **32**, average age **124 days** |
| Total billed, all time | **$1,136** |
| Active reps who have completed training | **0 of 7** |

Two numbers decide everything else:

**32 providers have sat at `awaiting` MedNecessity for four months.** Average age equals oldest age, so they all arrived together and *nothing has moved since*. These are signed, willing practices that cannot legally order yet. This is the single largest pool of recoverable revenue in the business.

**No active rep has completed training.** Not one. Eight of twelve reps have never signed a provider, and three (Jordan, Seth, Stefon) have had no onboarding at all past signing their contract — no Slack, no email, no cards.

### The conclusion that follows

A campaign of encouraging weekly emails would be treating the wrong illness. Reps are not under-motivated; they are **untrained and holding dead inventory**. A rep who signs a practice and then watches it sit for four months learns that selling does not work here. More cheerleading on top of that makes it worse, not better.

So the plan below is ordered by what is actually blocking money, not by what is easiest to automate.

---

## 2. Three campaigns, in priority order

### Campaign A — Unstick the 32 (weeks 1–4)

The highest-value work Avery can do. Nothing else competes.

1. Avery pulls the `awaiting` list from the portal weekly, grouped by rep.
2. For each provider she establishes **one** fact: what is it waiting on — IVR not submitted, paperwork incomplete, practice gone cold, or MedNecessity-side delay.
3. Anything missing paperwork → she drafts the EmeraNova/BLH registration form pre-filled and sends to the practice, CC the rep.
4. Anything MedNecessity-side → batched into a single chase list, escalated to Robert weekly, not one-by-one.
5. Anything cold → marked dead in the portal so it stops inflating the pipeline.

**Target: 32 → under 10 within four weeks.** Every provider cleared is a rep who sees their work turn real.

### Campaign B — Train everybody (weeks 1–3, parallel)

Zero of seven trained is not a motivation problem, it is an operations gap.

1. One 45-minute live session, recorded, covering: the product line, who it is for, the pricing sheet, and how to place an order in the portal.
2. Avery schedules it from her own calendar, labels Mountain and Central, uses the permanent Zoom room.
3. Recording plus the provider price sheet goes to every rep, active and suspended.
4. Avery ticks **Training received** in each rep's onboarding panel as they attend.
5. Jordan, Seth and Stefon additionally get the full onboarding run — Slack, mailbox, cards.

**Target: all 7 active reps showing 6/6 onboarding lights by end of week 3.**

### Campaign C — First-deal push (weeks 3–8)

Only once A and B are underway. A rep with a trained head and a live provider can actually close.

- Each rep picks **two** target practices. Not a list of twenty.
- Avery sends the price sheet and the FastSkin one-pager for those two, tailored, CC Robert.
- First order by any rep gets announced in `#agile-admins`. Social proof inside a 12-person team is worth more than any email.

**Target: 4 reps with a first order by week 8.**

---

## 3. Avery's cadence with reps

Deliberately light. The brief is to make sure reps are *communicated with*, not to give them homework.

| When | What | To whom |
|---|---|---|
| Mon 8:00 CT | Short week-opener: one industry item, one Agile item, what she needs from nobody | all reps (Robert approves first — existing rule) |
| Wed | Personal nudge **only to reps with something actually waiting on them** — a provider needing a signature, a stalled IVR | that rep, CC Robert |
| Fri 3:00 CT | "Here's what moved this week for you" — providers advanced, orders placed. Silence if nothing moved rather than filler | per rep, only if something moved |
| On event | Provider onboarded / first order / card arrived | that rep, same day |

**Rules that keep this from becoming noise:**

- Never send a rep a message that asks them to report something the portal already knows.
- No message without a reason. A week with nothing to say gets nothing sent.
- Chase a *blocker*, never a person's effort.

---

## 4. What we build into the portal, so reps never "report"

The reps' job is selling. Every status Avery needs should be a by-product of work they already do in the portal.

| Build | Replaces |
|---|---|
| **Rep dashboard "what's waiting on you"** — their providers stalled at a step, with the one action each needs | Avery asking "any update on X?" |
| **Provider stage + stalled-days** on the provider list, with an amber flag past 14 days | Manual pipeline review |
| **Weekly digest generator** — one Slack post per rep, auto-composed from portal state, that Avery sends as herself | Avery hand-assembling status |
| **Training / onboarding lights** *(already built, shipped)* | Spreadsheet tracking |
| **"Mark provider dead"** with a reason | 32-item list that never shrinks |

The digest generator is the keystone: it means Avery's weekly rep message is *generated from real state*, so it is never wrong and never generic, and no rep is ever asked to fill anything in.

---

## 5. How Avery and I coordinate

I have no direct channel to Avery — she runs on a different platform, and nothing in this session can message her. Workable route, in order of preference:

1. **Slack as the bus.** The portal already posts to Slack. A `#avery-tasks` channel where the portal posts the weekly rep-state digest and the stalled-provider list; Avery picks it up on her hourly check and acts. She replies in-thread; the portal records it. No new integration, uses the access she already has.
2. **This repo as the brief.** This file is the standing brief. When the plan changes, I update it and you tell Avery to re-read it. Version-controlled, so there is a history of what she was told and when.
3. **Email digest** to `avery@agilemedgroup.com` if Slack proves awkward.

I would start with (1) and (2) together. Neither needs anything new from you.

---

## 6. How we know it worked

Reviewed every Friday against the portal, not against activity volume:

| Measure | Now | Week 4 | Week 8 |
|---|---|---|---|
| Providers stuck at `awaiting` | 32 | < 10 | < 5 |
| Providers onboarded | 3 | 12 | 20 |
| Active reps trained | 0 / 7 | 7 / 7 | 7 / 7 |
| Reps with ≥1 order | 1 (suspended) | 2 | 4 |
| Billed, cumulative | $1,136 | — | meaningful |

**Emails sent is not a measure.** If the stalled count does not fall, the campaign failed regardless of how much was sent.

---

## 7. Open decisions for Robert

1. **MedNecessity.** 32 providers, 124 days. Is this their delay or ours? Until that is answered, Campaign A has no owner and everything else is decoration.
2. **Suspended reps.** Five are suspended, including the only one who ever sold. Reactivate or close out? They are in every count above and distort all of them.
3. **Training.** Who runs the session — you or Clark? Avery can schedule and chase, but not teach.
