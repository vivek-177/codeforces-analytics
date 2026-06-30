// Groups solved problems by difficulty buckets of 100
export function getDifficultyDistribution(submissions) {
  const solved = new Set()
  const buckets = {}

  submissions.forEach((sub) => {
    if (sub.verdict === 'OK' && sub.problem.rating) {
      const key = `${sub.problem.contestId}-${sub.problem.index}`
      if (!solved.has(key)) {
        solved.add(key)
        const bucket = Math.floor(sub.problem.rating / 100) * 100
        buckets[bucket] = (buckets[bucket] || 0) + 1
      }
    }
  })

  return Object.entries(buckets)
    .map(([rating, count]) => ({ rating: Number(rating), count }))
    .sort((a, b) => a.rating - b.rating)
}

// Groups solved problems by tag
export function getTopicDistribution(submissions) {
  const solved = new Set()
  const tags = {}

  submissions.forEach((sub) => {
    if (sub.verdict === 'OK') {
      const key = `${sub.problem.contestId}-${sub.problem.index}`
      if (!solved.has(key)) {
        solved.add(key)
        ;(sub.problem.tags || []).forEach((tag) => {
          tags[tag] = (tags[tag] || 0) + 1
        })
      }
    }
  })

  return Object.entries(tags)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
}

// Finds the weakest topics based on accepted ratio (only statistically relevant ones)
export function getWeakTopics(submissions, minAttempts = 4) {
  const stats = {}

  submissions.forEach((sub) => {
    ;(sub.problem.tags || []).forEach((tag) => {
      if (!stats[tag]) stats[tag] = { attempts: 0, accepted: new Set() }
      stats[tag].attempts += 1
      if (sub.verdict === 'OK') {
        stats[tag].accepted.add(`${sub.problem.contestId}-${sub.problem.index}`)
      }
    })
  })

  return Object.entries(stats)
    .map(([tag, { attempts, accepted }]) => ({
      tag,
      attempts,
      accepted: accepted.size,
      successRate: Math.round((accepted.size / attempts) * 100),
    }))
    .filter((t) => t.attempts >= minAttempts)
    .sort((a, b) => a.successRate - b.successRate)
    .slice(0, 6)
}

// Problems attempted but never solved
export function getUnsolvedProblems(submissions) {
  const solved = new Set()
  const attempted = new Map()

  submissions.forEach((sub) => {
    const key = `${sub.problem.contestId}-${sub.problem.index}`
    if (sub.verdict === 'OK') {
      solved.add(key)
    } else if (!attempted.has(key)) {
      attempted.set(key, sub.problem)
    }
  })

  return Array.from(attempted.entries())
    .filter(([key]) => !solved.has(key))
    .map(([, problem]) => problem)
}

export function getRecentSubmissions(submissions, count = 15) {
  return [...submissions]
    .sort((a, b) => b.creationTimeSeconds - a.creationTimeSeconds)
    .slice(0, count)
}
