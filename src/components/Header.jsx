export default function Header() {
  return (
    <header className="flex items-center justify-between py-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-teal flex items-center justify-center font-extrabold text-white shadow-glow">
          CF
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-slate-100 tracking-tight">
            CF Insights
          </h1>
          <p className="text-xs text-slate-400">
            Codeforces performance dashboard
          </p>
        </div>
      </div>
      <a
        href="https://codeforces.com"
        target="_blank"
        rel="noreferrer"
        className="hidden sm:inline-block text-sm text-slate-400 hover:text-accent transition"
      >
        codeforces.com ↗
      </a>
    </header>
  )
}
