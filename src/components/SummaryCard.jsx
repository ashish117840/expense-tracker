const toneClasses = {
  balance: "from-slate-900 to-slate-700 text-white",
  income: "from-emerald-500 to-green-600 text-white",
  expense: "from-rose-500 to-red-600 text-white",
};

function SummaryCard({ title, amount, tone = "balance" }) {
  return (
    <div
      className={`rounded-2xl bg-gradient-to-br p-5 shadow-[0_18px_40px_-32px_rgba(0,0,0,0.8)] ${
        toneClasses[tone] || toneClasses.balance
      }`}
    >
      <h2 className="text-sm font-medium opacity-90">{title}</h2>
      <p className="mt-2 text-3xl font-bold tracking-tight">{amount}</p>
    </div>
  );
}

export default SummaryCard;