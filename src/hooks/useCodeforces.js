import { useState, useCallback } from 'react'
import { fetchUserInfo, fetchUserSubmissions } from '../services/codeforcesApi'

export function useCodeforces() {
  const [profile, setProfile] = useState(null)
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const search = useCallback(async (handle) => {
    if (!handle?.trim()) return
    setLoading(true)
    setError(null)
    try {
      const [userInfo, userSubs] = await Promise.all([
        fetchUserInfo(handle.trim()),
        fetchUserSubmissions(handle.trim()),
      ])
      setProfile(userInfo)
      setSubmissions(userSubs)
    } catch (err) {
      setError(err.message || 'Something went wrong')
      setProfile(null)
      setSubmissions([])
    } finally {
      setLoading(false)
    }
  }, [])

  return { profile, submissions, loading, error, search }
}
