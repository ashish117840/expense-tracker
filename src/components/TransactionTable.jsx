import { useFinance } from "../context/FinanceContext";

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function TransactionTable({ data, role }) {
  const { deleteTransaction, setEditingTransaction } = useFinance();

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[680px]">
        <thead>
          <tr className="border-b bg-slate-50 text-left text-xs uppercase tracking-[0.12em] text-slate-500">
            <th className="p-3">Date</th>
            <th className="p-3">Category</th>
            <th className="p-3">Type</th>
            <th className="p-3">Amount</th>
            {role === "admin" && <th className="p-3">Actions</th>}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                className="p-6 text-center text-sm text-slate-600"
                colSpan={role === "admin" ? 5 : 4}
              >
                No transactions match the current filters.
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.id} className="border-b text-sm text-slate-700 last:border-b-0">
                <td className="p-3">{item.date}</td>
                <td className="p-3 font-medium">{item.category}</td>
                <td className="p-3 capitalize">
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-semibold ${
                      item.type === "income"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {item.type}
                  </span>
                </td>
                <td className="p-3 font-semibold">{formatCurrency(item.amount)}</td>

                {role === "admin" && (
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        className="rounded-md border border-slate-300 px-2 py-1 text-xs font-semibold text-slate-700"
                        onClick={() => setEditingTransaction(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="rounded-md border border-rose-200 bg-rose-50 px-2 py-1 text-xs font-semibold text-rose-700"
                        onClick={() => deleteTransaction(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;