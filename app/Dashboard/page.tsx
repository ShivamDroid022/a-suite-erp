"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import "../../lib/i18n";

export default function DashboardPage() {
  const { t } = useTranslation("common");

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-indigo-600">{t("overview")}</p>
            <h1 className="text-4xl font-semibold">{t("dashboardTitle")}</h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              {t("dashboardSubtitle")}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
              <h2 className="text-xl font-semibold">{t("sales")}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Track quotes, orders, and customer activity from a single sales overview.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
              <h2 className="text-xl font-semibold">{t("finance")}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Monitor cashflow, invoices, and budget summaries with clean financial controls.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
              <h2 className="text-xl font-semibold">{t("operations")}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Organize inventory, production, and fulfillment workflows in one place.
              </p>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
              <h2 className="text-xl font-semibold">{t("users")}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Manage teams, roles, and access across your ERP system.
              </p>
            </article>
          </div>

          <div className="mt-10">
            <Link
              href="/"
              className="inline-flex w-fit rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              Back to Home
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
