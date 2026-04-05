import { useState } from "react";
import { useFinance } from "../context/FinanceContext";

const emptyForm = {
  date: "",
  category: "",
  type: "income",
  amount: "",
};

function TransactionForm() {
  const { addTransaction, updateTransaction, editingTransaction, setEditingTransaction } =
    useFinance();

  const [form, setForm] = useState(() => ({
    date: editingTransaction?.date || "",
    category: editingTransaction?.category || "",
    type: editingTransaction?.type || "income",
    amount: editingTransaction ? String(editingTransaction.amount) : "",
  }));

  const isEditing = Boolean(editingTransaction);

  const handleChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEditing) {
      updateTransaction({
        ...form,
        id: editingTransaction.id,
      });
    } else {
      addTransaction(form);
    }

    setForm(emptyForm);
  };

  const cancelEdit = () => {
    setEditingTransaction(null);
    setForm(emptyForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_35px_-28px_rgba(0,0,0,0.8)]"
    >
      <h3 className="mb-3 text-lg font-semibold text-slate-900">
        {isEditing ? "Edit Transaction" : "Add Transaction"}
      </h3>

      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        <input
          type="date"
          value={form.date}
          onChange={(e) => handleChange("date", e.target.value)}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={form.category}
          onChange={(e) => handleChange("category", e.target.value)}
          className="border p-2 rounded"
          required
        />

        <select
          value={form.type}
          onChange={(e) => handleChange("type", e.target.value)}
          className="border p-2 rounded"
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => handleChange("amount", e.target.value)}
          className="border p-2 rounded"
          min="0"
          required
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">
          {isEditing ? "Save Changes" : "Add Transaction"}
        </button>
        {isEditing && (
          <button
            type="button"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
            onClick={cancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TransactionForm;