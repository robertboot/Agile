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

## 7. Monthly marketing program

Starts once training is done (week 3). Running campaigns at untrained reps holding
stalled providers just adds noise to a blocked funnel.

### The deal, stated plainly to reps

Agile runs air cover. The rep runs the ground game. Neither works alone, and
**air cover has never closed a wound-care account by itself.**

| Agile does centrally | The rep owns locally |
|---|---|
| Social posts targeted to the rep's territory | Walking into practices, in person |
| Email to our house list | Lunch-and-learns and in-services |
| The monthly kit — flyers, one-pagers, price sheets | Following up every lead by phone or in person |
| Reimbursement support via MedNecessity | Knowing which practices in their area treat wounds |

### What goes to reps each month

A kit, not a task list. Small enough to actually get done.

1. **One product focus** for the month, with the flyer and a provider price sheet.
2. **One talking point** — the single reason a practice should care this month.
3. **Two named targets** the rep picks themselves. Two, not twenty.
4. **Social copy** they can paste onto their own LinkedIn if they want. Optional.

### Monthly themes — first cycle

| Month | Focus | The local story |
|---|---|---|
| **January** | FastSkin Patch | Made from the patient's own blood. The one product that reaches practices that have already said no to donor tissue — so the target list is the rep's own closed-lost list. |
| **February** | Membrane line + reimbursement | Reimbursement is the #1 reason practices hesitate. Lead with MedNecessity doing benefit verification and chasing authorization on their behalf. |
| **March** | Microlyte + APIS | The non-tissue options. APIS early-start play: begin wound management during the 30-day conservative window without spending a skin-sub application. |

### The message Avery sends — draft copy

> **Subject: What we're running in your territory this month**
>
> Hi [name],
>
> Starting this month we're running social ads targeted to your area, and
> emailing the practices we already have on file. You'll see it going out —
> some of your providers may mention it.
>
> Two things worth being straight about.
>
> First, that activity is there to warm the ground, not to close anything. No
> practice has ever signed from an email. What closes is you walking in.
>
> Second, the local delivery is yours. The kit below has the flyer, the price
> sheet and the one thing worth saying this month. Pick two practices in your
> area and get in front of them. Two, done properly, beats a list of twenty.
>
> Anything you need from me — samples, a price sheet for a specific practice,
> a registration form pre-filled — just ask and I'll turn it round same day.
>
> Avery

### Portal support, so this is not paperwork

| Build | Why |
|---|---|
| **Monthly kit page** in the portal — current flyer, price sheet, talking point, social copy | One link in the monthly email, nothing to attach or chase |
| **"My two targets"** — rep names two practices for the month | The only thing a rep types, and it takes 30 seconds |
| **Visit logging from the provider page** — one tap, already exists as touchpoints | Avery sees activity without asking anyone for a report |
| **Territory view** — practices by state, so a rep can see their own patch | Reps with no providers have nowhere to start today |

Avery never asks a rep "how did the visit go?" — she reads the touchpoint and
follows up on the blocker, not the effort.

---

## 8. Two things to fix before promising reps air cover

**We have no prospect list.** The only emails in the portal are the **35
providers already signed**, across 9 states. So "emailing our list" currently
means emailing existing customers — useful for reorders, useless as
prospecting. Telling reps we are emailing prospects in their area would be a
promise we cannot keep today. Either we buy or build a prospect list, or the
message says plainly that email covers existing accounts only.

**Bulk sending may not be wired up.** Email needs a Resend key and a from
address set in production. Worth confirming before the first campaign; without
it the social half runs and the email half silently does not.

Neither blocks the local playbook, which is the half that actually closes.

---

## 9. Open decisions for Robert

1. **MedNecessity.** 32 providers, 124 days. Is this their delay or ours? Until that is answered, Campaign A has no owner and everything else is decoration.
2. **Suspended reps.** Five are suspended, including the only one who ever sold. Reactivate or close out? They are in every count above and distort all of them.
3. **Training.** Who runs the session — you or Clark? Avery can schedule and chase, but not teach.
4. **Prospect list.** Do we buy one, build one from the territories we cover, or tell reps the email half is existing accounts only?
5. **Social budget and channels.** Which platforms, and what are we willing to spend per territory per month?
