import {
  CartesianGrid,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

function Charts({ trendData, pieData }) {
  const hasTrendData = trendData.length > 0;
  const hasPieData = pieData.length > 0;

  const COLORS = ["#0ea5e9", "#22c55e", "#f97316", "#f43f5e", "#8b5cf6"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.45)]">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Balance Trend</h2>
        {hasTrendData ? (
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="balance"
                stroke="#0f172a"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-[260px] items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 text-center text-sm text-slate-600">
            No time-series data yet. Add transactions to see trend movement.
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.45)]">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Spending Breakdown
        </h2>
        {hasPieData ? (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={88} label>
                {pieData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-[260px] items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 text-center text-sm text-slate-600">
            No expense transactions available for category insights.
          </div>
        )}
      </div>
    </div>
  );
}

export default Charts;