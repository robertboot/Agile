---
name: avery-ops
description: Run the weekly Agile rep-activation loop — pull the funnel from the portal, work the stalled providers, and prepare what Avery sends reps. Use when asked to run the Avery loop, prepare the weekly rep digest, chase stalled providers, or roll out the monthly marketing kit.
---

# Avery ops loop

The standing procedure behind `docs/AVERY-MARKETING-PLAN.md`. Read that plan
first — it holds the strategy and the current campaign priorities. This file is
how to execute it.

## Before anything else

The portal is the source of truth. **Never report a funnel number from memory
or from an earlier message in the conversation** — query it. Numbers in this
project have moved between sessions and stale figures have been wrong before.

```
POST https://api.supabase.com/v1/projects/lqrrmlmeagpgwlyijeyd/database/query
Authorization: Bearer $SUPABASE_ACCESS_TOKEN
{"query": "..."}
```

## The weekly loop

### 1. Pull the funnel

```sql
select pr.display_name rep, p.practice_name, p.approved, p.mednecessity_status,
       floor(extract(day from now() - p.created_at))::int days,
       (rd.training_completed_at is not null) trained
  from profiles pr
  left join rep_details rd on rd.profile_id = pr.id
  left join providers p on p.rep_id = pr.id and p.deleted_at is null
 where pr.role = 'rep' and pr.status = 'active' and pr.deleted_at is null
 order by pr.display_name, days desc;
```

The portal composes the same thing itself in `apps/web/src/lib/avery-digest.ts`
and posts it to Slack every Monday via `/api/cron/avery-digest`. Use the code
path where you can; the SQL is for checking it or for an off-schedule look.

### 2. Triage what is stalled

A provider stuck 14+ days needs one of four answers, and the job is to find out
which — not to chase the rep for an update:

| Stage | What it means | Action |
|---|---|---|
| `awaiting approval` | Agile has not approved them yet | Ours. Approve or say why not. |
| `awaiting` MedNecessity, approved | Sitting with MedNecessity | Batch into one chase list. Escalate weekly, never one-by-one. |
| Paperwork missing | Registration form incomplete | Pre-fill the EmeraNova/BLH form, send to the practice, CC the rep. |
| Practice gone cold | No response, no intent | Mark dead with a reason, so the pipeline stops lying. |

### 3. Draft what Avery sends

Rules that keep this from becoming noise:

- **No message without a reason.** A quiet week gets nothing sent.
- **Never ask a rep for something the portal already knows.**
- **Chase the blocker, not the person's effort.** "Pinnacle Pain needs a
  signature" — not "how's it going with Pinnacle?"
- Light week: one Monday opener, a Wednesday nudge *only to reps with something
  genuinely waiting on them*, a Friday note *only if something moved*.

### 4. Report upward

What belongs in front of Robert, weekly and batched:

- Providers stuck with MedNecessity, as one list with ages
- Reps still untrained
- Anything needing a decision — never a running commentary

## Monthly

Roll the kit for the month from the plan's theme table: product focus, flyer,
price sheet, one talking point, social copy. Reps pick two target practices.
Remind them plainly that central social and email warm the ground; the local
visit is what closes.

## Hard limits

- **Never push a payment to QuickBooks to mark an order paid.** Use the Order
  Board's *Check QuickBooks* sync, which books the collection only. Pushing
  posts the money twice.
- **Never invite a rep to Slack before their agreement is signed.**
- **Nothing to `all@agilemedgroup.com` without Robert's explicit OK.**
- **Never make reimbursement claims** that are not on the official flyer.
- Avery is a persona the reps deal with as a colleague. Do not write invented
  personal history for her, and do not script a denial for a rep who asks
  directly whether she is a bot — that call is Robert's, not this loop's.
