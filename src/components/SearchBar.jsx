import { useState } from 'react'

export default function SearchBar({ onSearch, loading }) {
  const [handle, setHandle] = useState('')

  const submit = (e) => {
    e.preventDefault()
    onSearch(handle)
  }

  return (
    <form onSubmit={submit} className="card flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
      <input
        className="input-field flex-1"
        placeholder="Enter a Codeforces handle (e.g. tourist)"
        value={handle}
        onChange={(e) => setHandle(e.target.value)}
      />
      <button type="submit" className="btn-primary disabled:opacity-50" disabled={loading}>
        {loading ? 'Searching…' : 'Analyze'}
      </button>
    </form>
  )
}
