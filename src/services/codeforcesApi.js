import axios from 'axios'

const BASE_URL = 'https://codeforces.com/api'

export async function fetchUserInfo(handle) {
  const { data } = await axios.get(`${BASE_URL}/user.info`, {
    params: { handles: handle },
  })
  if (data.status !== 'OK') throw new Error('User not found')
  return data.result[0]
}

export async function fetchUserSubmissions(handle) {
  const { data } = await axios.get(`${BASE_URL}/user.status`, {
    params: { handle, from: 1, count: 10000 },
  })
  if (data.status !== 'OK') throw new Error('Could not fetch submissions')
  return data.result
}

export async function fetchUpcomingContests() {
  const { data } = await axios.get(`${BASE_URL}/contest.list`, {
    params: { gym: false },
  })
  if (data.status !== 'OK') throw new Error('Could not fetch contests')
  return data.result.filter((c) => c.phase === 'BEFORE').reverse()
}
