const VERDICT_STYLE = {
  OK: { bg: 'rgba(52,211,153,0.15)', color: '#34d399', label: 'Accepted' },
  WRONG_ANSWER: { bg: 'rgba(248,113,113,0.15)', color: '#f87171', label: 'Wrong Answer' },
  TIME_LIMIT_EXCEEDED: { bg: 'rgba(250,204,21,0.15)', color: '#facc15', label: 'TLE' },
  RUNTIME_ERROR: { bg: 'rgba(251,146,60,0.15)', color: '#fb923c', label: 'Runtime Error' },
}

function verdictStyle(v) {
  return VERDICT_STYLE[v] || { bg: 'rgba(148,163,184,0.15)', color: '#94a3b8', label: v?.replaceAll('_', ' ') || 'Unknown' }
}

export default function RecentSubmissionsTable({ data }) {
  if (!data?.length) {
    return <p className="text-slate-500 text-sm">No recent submissions found.</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-400 border-b border-base-600">
            <th className="py-2 pr-4">Problem</th>
            <th className="py-2 pr-4">Language</th>
            <th className="py-2 pr-4">Verdict</th>
            <th className="py-2">Submitted</th>
          </tr>
        </thead>
        <tbody>
          {data.map((sub) => {
            const style = verdictStyle(sub.verdict)
            return (
              <tr key={sub.id} className="border-b border-base-700/60 hover:bg-base-700/40">
                <td className="py-2 pr-4">
                  <a
                    href={`https://codeforces.com/contest/${sub.problem.contestId}/problem/${sub.problem.index}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-200 hover:text-accent transition"
                  >
                    {sub.problem.name}
                  </a>
                </td>
                <td className="py-2 pr-4 text-slate-400">{sub.programmingLanguage}</td>
                <td className="py-2 pr-4">
                  <span className="badge" style={{ backgroundColor: style.bg, color: style.color }}>
                    {style.label}
                  </span>
                </td>
                <td className="py-2 text-slate-400">
                  {new Date(sub.creationTimeSeconds * 1000).toLocaleDateString()}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
