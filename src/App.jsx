import { useMemo } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import Loader from './components/Loader'
import StatsOverview from './components/Stats/StatsOverview'
import DifficultyChart from './components/Charts/DifficultyChart'
import TopicChart from './components/Charts/TopicChart'
import WeakTopicsTable from './components/Tables/WeakTopicsTable'
import RecentSubmissionsTable from './components/Tables/RecentSubmissionsTable'
import UnsolvedProblems from './components/UnsolvedProblems'
import UpcomingContests from './components/UpcomingContests'
import { useCodeforces } from './hooks/useCodeforces'
import {
  getDifficultyDistribution,
  getTopicDistribution,
  getWeakTopics,
  getUnsolvedProblems,
  getRecentSubmissions,
} from './utils/analytics'

export default function App() {
  const { profile, submissions, loading, error, search } = useCodeforces()

  const difficultyData = useMemo(() => getDifficultyDistribution(submissions), [submissions])
  const topicData = useMemo(() => getTopicDistribution(submissions), [submissions])
  const weakTopics = useMemo(() => getWeakTopics(submissions), [submissions])
  const unsolved = useMemo(() => getUnsolvedProblems(submissions), [submissions])
  const recent = useMemo(() => getRecentSubmissions(submissions), [submissions])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
      <Header />

      <SearchBar onSearch={search} loading={loading} />

      {error && (
        <div className="mt-4 card border-red-500/40 text-red-400 text-sm">{error}</div>
      )}

      {loading && <Loader />}

      {!loading && profile && (
        <div className="mt-6 space-y-6">
          <StatsOverview profile={profile} />

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card">
              <h2 className="section-title">📊 Difficulty Distribution</h2>
              <DifficultyChart data={difficultyData} />
            </div>
            <div className="card">
              <h2 className="section-title">🥧 Topic Distribution</h2>
              <TopicChart data={topicData} />
            </div>
          </div>

          <div className="card">
            <h2 className="section-title">🎯 Weak Topic Detection</h2>
            <WeakTopicsTable data={weakTopics} />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card">
              <h2 className="section-title">❌ Unsolved Backlog</h2>
              <UnsolvedProblems problems={unsolved} />
            </div>
            <div className="card">
              <h2 className="section-title">📅 Upcoming Contests</h2>
              <UpcomingContests />
            </div>
          </div>

          <div className="card">
            <h2 className="section-title">📜 Recent Activity</h2>
            <RecentSubmissionsTable data={recent} />
          </div>
        </div>
      )}

      {!loading && !profile && !error && (
        <div className="mt-10 text-center text-slate-500">
          Enter a Codeforces handle above to view their analytics dashboard.
        </div>
      )}
    </div>
  )
}
