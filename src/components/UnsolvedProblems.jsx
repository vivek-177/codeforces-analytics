export default function UnsolvedProblems({ problems }) {
  if (!problems?.length) {
    return <p className="text-slate-500 text-sm">No unsolved backlog — nice work!</p>
  }

  return (
    <div className="grid sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
      {problems.slice(0, 20).map((p) => (
        <a
          key={`${p.contestId}-${p.index}`}
          href={`https://codeforces.com/contest/${p.contestId}/problem/${p.index}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between bg-base-700/60 hover:bg-base-700 rounded-lg px-3 py-2 transition"
        >
          <span className="text-sm text-slate-200 truncate pr-2">{p.name}</span>
          <span className="badge bg-accent/15 text-accent-light shrink-0">
            {p.rating ?? '?'}
          </span>
        </a>
      ))}
    </div>
  )
}
