import { useEffect, useState } from 'react'
import { fetchUpcomingContests } from '../services/codeforcesApi'

function timeUntil(seconds) {
  const diff = seconds * 1000 - Date.now()
  if (diff <= 0) return 'Starting soon'
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  return `${days}d ${hours}h`
}

export default function UpcomingContests() {
  const [contests, setContests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUpcomingContests()
      .then((data) => setContests(data.slice(0, 6)))
      .catch(() => setContests([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-slate-500 text-sm">Loading contests…</p>
  if (!contests.length) return <p className="text-slate-500 text-sm">No upcoming contests found.</p>

  return (
    <div className="space-y-3">
      {contests.map((c) => (
        <div
          key={c.id}
          className="flex items-center justify-between bg-base-700/60 hover:bg-base-700 rounded-lg px-4 py-3 transition"
        >
          <div className="pr-3">
            <p className="text-sm font-medium text-slate-200">{c.name}</p>
            <p className="text-xs text-slate-400">
              {new Date(c.startTimeSeconds * 1000).toLocaleString()}
            </p>
          </div>
          <span className="badge bg-teal/15 text-teal shrink-0">
            {timeUntil(c.startTimeSeconds)}
          </span>
        </div>
      ))}
    </div>
  )
}
