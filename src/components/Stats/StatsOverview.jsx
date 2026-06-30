import { getRankColor } from '../../utils/rankColors'

function StatCard({ label, value, color }) {
  return (
    <div className="card flex-1 min-w-[150px]">
      <p className="text-xs uppercase tracking-wide text-slate-400 mb-1">{label}</p>
      <p className="text-2xl font-bold" style={{ color: color || '#e2e8f0' }}>
        {value}
      </p>
    </div>
  )
}

export default function StatsOverview({ profile }) {
  if (!profile) return null

  return (
    <div className="flex flex-wrap gap-4">
      <StatCard
        label="Current Rating"
        value={profile.rating ?? 'Unrated'}
        color={getRankColor(profile.rank)}
      />
      <StatCard
        label="Current Rank"
        value={profile.rank ?? 'Unrated'}
        color={getRankColor(profile.rank)}
      />
      <StatCard
        label="Max Rating"
        value={profile.maxRating ?? 'N/A'}
        color={getRankColor(profile.maxRank)}
      />
      <StatCard
        label="Max Rank"
        value={profile.maxRank ?? 'N/A'}
        color={getRankColor(profile.maxRank)}
      />
    </div>
  )
}
