import { lazy, Suspense } from "react";
import SummaryCard from "../components/SummaryCard";
import TransactionForm from "../components/TransactionForm";
import TransactionTable from "../components/TransactionTable";
import { useFinance } from "../context/FinanceContext";

const Charts = lazy(() => import("../components/Charts"));

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function Dashboard() {
  const {
    transactions,
    filteredTransactions,
    role,
    setRole,
    filters,
    setFilters,
    resetFilters,
    editingTransaction,
    summary,
    trendData,
    spendingBreakdown,
    insights,
  } = useFinance();

  const monthlyComparisonText = (() => {
    if (insights.monthlyExpense.previous === 0 && insights.monthlyExpense.current === 0) {
      return "No expense data for this or previous month.";
    }

    if (insights.monthlyExpense.previous === 0) {
      return `Started spending this month with ${formatCurrency(
        insights.monthlyExpense.current
      )}.`;
    }

    const direction = insights.delta >= 0 ? "higher" : "lower";
    const deltaAbs = Math.abs(insights.delta);
    return `${formatCurrency(deltaAbs)} ${direction} than last month.`;
  })();

  return (
    <main className="space-y-8">
      <section className="grid gap-4 rounded-3xl border border-white/60 bg-white/80 p-4 shadow-[0_20px_45px_-30px_rgba(0,0,0,0.4)] backdrop-blur md:grid-cols-[1fr_auto] md:items-center md:p-6">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">
            Dashboard Overview
          </h2>
          <p className="text-sm text-slate-600 md:text-base">
            {transactions.length} transaction{transactions.length === 1 ? "" : "s"} tracked
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="text-sm font-medium text-slate-600" htmlFor="role-selector">
            Role
          </label>
          <select
            id="role-selector"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 outline-none ring-0 transition focus:border-slate-400"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SummaryCard
          title="Total Balance"
          amount={formatCurrency(summary.balance)}
          tone="balance"
        />
        <SummaryCard
          title="Total Income"
          amount={formatCurrency(summary.totalIncome)}
          tone="income"
        />
        <SummaryCard
          title="Total Expense"
          amount={formatCurrency(summary.totalExpense)}
          tone="expense"
        />
      </section>

      <Suspense
        fallback={
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="h-[292px] animate-pulse rounded-2xl border border-white/60 bg-white/70" />
            <div className="h-[292px] animate-pulse rounded-2xl border border-white/60 bg-white/70" />
          </section>
        }
      >
        <Charts trendData={trendData} pieData={spendingBreakdown} />
      </Suspense>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-white/60 bg-white/80 p-5 shadow-[0_14px_40px_-28px_rgba(0,0,0,0.5)]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Highest Spending Category
          </p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {insights.topCategory ? insights.topCategory.name : "No data"}
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {insights.topCategory
              ? formatCurrency(insights.topCategory.value)
              : "Add expense transactions to unlock this insight."}
          </p>
        </article>

        <article className="rounded-2xl border border-white/60 bg-white/80 p-5 shadow-[0_14px_40px_-28px_rgba(0,0,0,0.5)]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Monthly Comparison
          </p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {formatCurrency(insights.monthlyExpense.current)}
          </h3>
          <p className="mt-1 text-sm text-slate-600">{monthlyComparisonText}</p>
        </article>

        <article className="rounded-2xl border border-white/60 bg-white/80 p-5 shadow-[0_14px_40px_-28px_rgba(0,0,0,0.5)]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Average Expense
          </p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {formatCurrency(insights.averageExpense)}
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Per expense transaction in your current dataset.
          </p>
        </article>
      </section>

      <section className="space-y-4 rounded-3xl border border-white/70 bg-white/85 p-4 shadow-[0_20px_45px_-30px_rgba(0,0,0,0.4)] md:p-6">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[220px] flex-1">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Search
            </label>
            <input
              type="text"
              placeholder="Search by category"
              value={filters.search}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, search: event.target.value }))
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-slate-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Type
            </label>
            <select
              value={filters.type}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, type: event.target.value }))
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Sort
            </label>
            <select
              value={filters.sortBy}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, sortBy: event.target.value }))
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none"
            >
              <option value="date-desc">Date: Newest</option>
              <option value="date-asc">Date: Oldest</option>
              <option value="amount-desc">Amount: High to Low</option>
              <option value="amount-asc">Amount: Low to High</option>
            </select>
          </div>

          <button
            type="button"
            className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            onClick={resetFilters}
          >
            Reset
          </button>
        </div>

        {role === "admin" ? (
          <TransactionForm key={editingTransaction?.id || "new"} />
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            Viewer mode is active. Switch to Admin role to add or edit transactions.
          </div>
        )}

        <TransactionTable data={filteredTransactions} role={role} />
      </section>
    </main>
  );
}

export default Dashboard;