/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { transactions as seedTransactions } from "../data/mockData";

const FinanceContext = createContext(null);

const defaultFilters = {
  search: "",
  type: "all",
  sortBy: "date-desc",
};

function normalizeTransaction(item) {
  return {
    ...item,
    amount: Number(item.amount),
  };
}

function formatMonthKey(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return "Invalid";
  }

  return new Intl.DateTimeFormat("en-IN", {
    month: "short",
    year: "numeric",
  }).format(date);
}

function getMonthTimestamp(label) {
  const [month, year] = label.split(" ");
  return new Date(`${month} 1, ${year}`).getTime();
}

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    const raw = localStorage.getItem("finance-transactions");

    if (!raw) {
      return seedTransactions.map(normalizeTransaction);
    }

    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.map(normalizeTransaction)
        : seedTransactions.map(normalizeTransaction);
    } catch {
      return seedTransactions.map(normalizeTransaction);
    }
  });
  const [role, setRole] = useState("admin");
  const [filters, setFilters] = useState(defaultFilters);
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    localStorage.setItem("finance-transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (payload) => {
    const nextItem = normalizeTransaction({
      ...payload,
      id: Date.now(),
    });

    setTransactions((prev) => [nextItem, ...prev]);
  };

  const updateTransaction = (payload) => {
    const nextItem = normalizeTransaction(payload);

    setTransactions((prev) =>
      prev.map((item) => (item.id === nextItem.id ? nextItem : item))
    );
    setEditingTransaction(null);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
    setEditingTransaction((prev) => (prev?.id === id ? null : prev));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  const filteredTransactions = useMemo(() => {
    const searchQuery = filters.search.trim().toLowerCase();

    const filtered = transactions.filter((item) => {
      const matchesType =
        filters.type === "all" ? true : item.type === filters.type;
      const matchesSearch =
        searchQuery.length === 0
          ? true
          : item.category.toLowerCase().includes(searchQuery);

      return matchesType && matchesSearch;
    });

    const sorted = [...filtered];

    sorted.sort((a, b) => {
      switch (filters.sortBy) {
        case "amount-asc":
          return a.amount - b.amount;
        case "amount-desc":
          return b.amount - a.amount;
        case "date-asc":
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case "date-desc":
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });

    return sorted;
  }, [filters, transactions]);

  const categoryOptions = useMemo(() => {
    const categories = new Set(transactions.map((item) => item.category));
    return Array.from(categories).sort();
  }, [transactions]);

  const summary = useMemo(() => {
    const totalIncome = transactions
      .filter((item) => item.type === "income")
      .reduce((sum, item) => sum + item.amount, 0);

    const totalExpense = transactions
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + item.amount, 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
    };
  }, [transactions]);

  const trendData = useMemo(() => {
    const monthMap = new Map();

    transactions.forEach((item) => {
      const monthLabel = formatMonthKey(item.date);
      if (!monthMap.has(monthLabel)) {
        monthMap.set(monthLabel, { income: 0, expense: 0 });
      }
      const entry = monthMap.get(monthLabel);
      entry[item.type] += item.amount;
    });

    const rows = Array.from(monthMap.entries()).map(([month, values]) => ({
      month,
      balance: values.income - values.expense,
      income: values.income,
      expense: values.expense,
    }));

    rows.sort((a, b) => getMonthTimestamp(a.month) - getMonthTimestamp(b.month));
    return rows;
  }, [transactions]);

  const spendingBreakdown = useMemo(() => {
    const categoryTotals = new Map();

    transactions.forEach((item) => {
      if (item.type !== "expense") {
        return;
      }
      categoryTotals.set(
        item.category,
        (categoryTotals.get(item.category) || 0) + item.amount
      );
    });

    return Array.from(categoryTotals.entries()).map(([name, value]) => ({
      name,
      value,
    }));
  }, [transactions]);

  const insights = useMemo(() => {
    const topCategory =
      spendingBreakdown.length === 0
        ? null
        : [...spendingBreakdown].sort((a, b) => b.value - a.value)[0];

    const currentMonth = new Date().toISOString().slice(0, 7);
    const previousDate = new Date();
    previousDate.setMonth(previousDate.getMonth() - 1);
    const previousMonth = previousDate.toISOString().slice(0, 7);

    const monthlyExpense = {
      current: 0,
      previous: 0,
    };

    transactions.forEach((item) => {
      if (item.type !== "expense") {
        return;
      }
      const month = item.date.slice(0, 7);
      if (month === currentMonth) {
        monthlyExpense.current += item.amount;
      }
      if (month === previousMonth) {
        monthlyExpense.previous += item.amount;
      }
    });

    const delta = monthlyExpense.current - monthlyExpense.previous;

    const averageExpense =
      transactions.filter((item) => item.type === "expense").length === 0
        ? 0
        : Number(
            (
              summary.totalExpense /
              transactions.filter((item) => item.type === "expense").length
            ).toFixed(0)
          );

    return {
      topCategory,
      monthlyExpense,
      delta,
      averageExpense,
    };
  }, [spendingBreakdown, summary.totalExpense, transactions]);

  const value = {
    transactions,
    filteredTransactions,
    role,
    setRole,
    filters,
    setFilters,
    resetFilters,
    editingTransaction,
    setEditingTransaction,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    categoryOptions,
    summary,
    trendData,
    spendingBreakdown,
    insights,
  };

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error("useFinance must be used inside FinanceProvider");
  }
  return context;
}