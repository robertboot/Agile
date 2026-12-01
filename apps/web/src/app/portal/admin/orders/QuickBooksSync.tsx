"use client";

import { useState, useTransition } from "react";
import { formatCents } from "@agile/shared";
import {
  previewQuickBooksPayments,
  syncQuickBooksPayments,
  type QboPaymentRow,
} from "@/app/portal/admin/actions";

/**
 * Reconcile payments QuickBooks already has against what the portal has booked.
 *
 * Always previews before writing — this accrues commission, so an admin should
 * see the list first. Applying books the collection only; the money is already
 * in QuickBooks and pushing it again would post the payment twice.
 */
export function QuickBooksSync() {
  const [rows, setRows] = useState<QboPaymentRow[] | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [checking, startCheck] = useTransition();
  const [applying, startApply] = useTransition();

  function check() {
    setError(null);
    setDone(null);
    startCheck(async () => {
      const r = await previewQuickBooksPayments();
      if (!r.ok) setError(r.error ?? "Could not reach QuickBooks");
      else setRows(r.rows ?? []);
    });
  }

  function apply() {
    setError(null);
    startApply(async () => {
      const r = await syncQuickBooksPayments();
      if (r.applied) {
        setDone(
          `Recorded ${r.applied} payment${r.applied === 1 ? "" : "s"} totalling ${formatCents(
            r.totalCents ?? 0,
          )}.`,
        );
      }
      if (r.failures && r.failures.length > 0) setError(r.failures.join(" · "));
      setRows(null);
    });
  }

  const total = (rows ?? []).reduce((a, r) => a + r.deltaCents, 0);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-navy-900">Payments in QuickBooks</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Find invoices QuickBooks shows as paid that the portal hasn&apos;t booked yet.
          </p>
        </div>
        <button
          type="button"
          onClick={check}
          disabled={checking || applying}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
        >
          {checking ? "Checking…" : "Check QuickBooks"}
        </button>
      </div>

      {done && <p className="mt-3 text-sm text-emerald-700">{done}</p>}
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {rows?.length === 0 && (
        <p className="mt-3 text-sm text-slate-600">
          Nothing outstanding — every QuickBooks payment is already booked.
        </p>
      )}

      {rows && rows.length > 0 && (
        <>
          <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-500">
                <tr>
                  <th className="px-3 py-2 font-medium">Invoice</th>
                  <th className="px-3 py-2 font-medium">Provider</th>
                  <th className="px-3 py-2 font-medium">Patient</th>
                  <th className="px-3 py-2 text-right font-medium">Billed</th>
                  <th className="px-3 py-2 text-right font-medium">Booked</th>
                  <th className="px-3 py-2 text-right font-medium">To record</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.orderId} className="border-t border-slate-100">
                    <td className="px-3 py-2 font-mono text-xs">#{r.invoiceNumber ?? "—"}</td>
                    <td className="px-3 py-2">{r.practice}</td>
                    <td className="px-3 py-2 text-slate-600">{r.patient ?? "—"}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-slate-600">
                      {formatCents(r.billedCents)}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums text-slate-600">
                      {formatCents(r.collectedCents)}
                    </td>
                    <td className="px-3 py-2 text-right font-semibold tabular-nums text-emerald-700">
                      {formatCents(r.deltaCents)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={apply}
              disabled={applying}
              className="btn-brand rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {applying ? "Recording…" : `Record ${rows.length} payment${rows.length === 1 ? "" : "s"} — ${formatCents(total)}`}
            </button>
            <span className="text-xs text-slate-500">
              Books the collection and accrues commission. Nothing is pushed back to QuickBooks.
            </span>
          </div>
        </>
      )}
    </section>
  );
}
