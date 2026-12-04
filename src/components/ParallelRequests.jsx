
import { useState } from "react"
import { getJSON } from "../api/client"
import { Users, RefreshCw } from "lucide-react"

export default function ParallelRequests() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [mode, setMode] = useState("")

  async function loadWithPromiseAll() {
    setLoading(true)
    setError("")
    setMessage("")
    setMode("Promise.all")
    setUsers([])

    try {
      const [usersData, postsData] = await Promise.all([
        getJSON("https://dummyjson.com/users?limit=10"),
        getJSON("https://dummyjson.com/posts?limit=0"),
      ])

      const postCounts = postsData.posts.reduce((counts, post) => {
        counts[post.userId] = (counts[post.userId] || 0) + 1
        return counts
      }, {})

      setUsers(
        usersData.users.map((user) => ({
          ...user,
          postCount: postCounts[user.id] || 0,
        }))
      )

      setMessage("Both requests completed successfully.")
    } catch (err) {
      setError(err.message || "A request failed.")
    } finally {
      setLoading(false)
    }
  }

  async function loadWithAllSettled() {
    setLoading(true)
    setError("")
    setMessage("")
    setMode("Promise.allSettled")
    setUsers([])

    const results = await Promise.allSettled([
      getJSON("https://dummyjson.com/users?limit=10"),
      getJSON("https://dummyjson.com/invalid-posts-endpoint"),
    ])

    const [usersResult, postsResult] = results

    if (usersResult.status === "fulfilled") {
      setUsers(
        usersResult.value.users.map((user) => ({
          ...user,
          postCount: null,
        }))
      )
    }

    if (usersResult.status === "rejected") {
      setError("Users request failed: " + usersResult.reason.message)
    }

    if (postsResult.status === "rejected") {
      setMessage(
        "Posts request failed as expected. The successful users data is still available."
      )
    } else {
      setMessage("Both requests completed successfully.")
    }

    setLoading(false)
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
          <Users size={23} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Parallel Requests
          </h2>
          <p className="text-sm text-slate-500">
            Compare Promise.all and Promise.allSettled
          </p>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-3">
        <button
          onClick={loadWithPromiseAll}
          disabled={loading}
          className="rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
        >
          Run Promise.all
        </button>

        <button
          onClick={loadWithAllSettled}
          disabled={loading}
          className="rounded-xl bg-slate-800 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-900 disabled:opacity-50"
        >
          Run Promise.allSettled
        </button>
      </div>

      {loading && (
        <p role="status" className="animate-pulse text-sm text-slate-500">
          Loading requests...
        </p>
      )}

      {error && (
        <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {message && (
        <p className="mb-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
          {message}
        </p>
      )}

      {mode && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-violet-700">
          Current method: {mode}
        </p>
      )}

      {users.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-3 pr-4">User</th>
                <th className="py-3">Posts</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-slate-100">
                  <td className="py-3 pr-4 font-medium text-slate-700">
                    {user.firstName} {user.lastName}
                  </td>
                  <td className="py-3 text-slate-600">
                    {user.postCount === null
                      ? "Unavailable"
                      : user.postCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <button
        type="button"
        onClick={
          mode === "Promise.allSettled"
            ? loadWithAllSettled
            : loadWithPromiseAll
        }
        disabled={loading || !mode}
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 disabled:opacity-40"
      >
        <RefreshCw size={15} />
        Run again
      </button>
    </section>
  )
}
