
import { useState } from "react"
import { getJSON } from "../api/client"
import { Quote, RefreshCw } from "lucide-react"

export default function QuoteWidget() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function loadQuote() {
    setLoading(true)
    setError("")

    try {
      const data = await getJSON(
        "https://dummyjson.com/quotes/random"
      )
      setQuote(data)
    } catch (err) {
      setError(err.message || "Unable to load quote.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700">
          <Quote size={22} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-800">Random Quote</h2>
          <p className="text-sm text-slate-500">
            Fetch a new quote from DummyJSON
          </p>
        </div>
      </div>

      {loading && (
        <div role="status" className="animate-pulse space-y-3">
          <div className="h-4 rounded bg-slate-200" />
          <div className="h-4 w-3/4 rounded bg-slate-200" />
          <span className="sr-only">Loading quote...</span>
        </div>
      )}

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>
      )}

      {quote && !loading && (
        <blockquote className="mb-5 border-l-4 border-indigo-500 pl-4">
          <p className="text-lg leading-8 text-slate-700">
            "{quote.quote}"
          </p>
          <footer className="mt-3 text-sm font-semibold text-indigo-700">
            — {quote.author}
          </footer>
        </blockquote>
      )}

      {!quote && !loading && !error && (
        <p className="mb-5 text-sm text-slate-500">
          Click the button to discover a random quote.
        </p>
      )}

      <button
        type="button"
        onClick={loadQuote}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-xl bg-[#B7791F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#925F18] disabled:opacity-50"
      >
        <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
        {loading ? "Loading..." : "Get Random Quote"}
      </button>
    </section>
  )
}
