import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="app-shell min-h-screen px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 rounded-3xl border border-white/50 bg-white/75 p-6 shadow-[0_10px_40px_-25px_rgba(0,0,0,0.45)] backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Finance Dashboard UI
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            Personal Finance Control Center
          </h1>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            Track cashflow, compare spending, and manage transactions with
            role-based controls.
          </p>
        </header>
        <Dashboard />
      </div>
    </div>
  );
}

export default App;