export default function WeakTopicsTable({ data }) {
  if (!data?.length) {
    return <p className="text-slate-500 text-sm">Not enough data to detect weak topics yet.</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-400 border-b border-base-600">
            <th className="py-2 pr-4">Topic</th>
            <th className="py-2 pr-4">Attempts</th>
            <th className="py-2 pr-4">Accepted</th>
            <th className="py-2">Success %</th>
          </tr>
        </thead>
        <tbody>
          {data.map((t) => (
            <tr key={t.tag} className="border-b border-base-700/60 hover:bg-base-700/40">
              <td className="py-2 pr-4 font-medium text-slate-200 capitalize">{t.tag}</td>
              <td className="py-2 pr-4 text-slate-400">{t.attempts}</td>
              <td className="py-2 pr-4 text-slate-400">{t.accepted}</td>
              <td className="py-2">
                <span
                  className="badge"
                  style={{
                    backgroundColor:
                      t.successRate < 30 ? 'rgba(248,113,113,0.15)' : 'rgba(250,204,21,0.15)',
                    color: t.successRate < 30 ? '#f87171' : '#facc15',
                  }}
                >
                  {t.successRate}%
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
