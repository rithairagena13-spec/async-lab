
import { useEffect, useState } from "react"
import { CloudSun, RefreshCw, MapPin, Thermometer } from "lucide-react"
import { getJSON } from "../api/client"

export default function WeatherWidget() {
  const [temperature, setTemperature] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  async function loadWeather() {
    setLoading(true)
    setError("")

    try {
      const data = await getJSON(
        "https://api.open-meteo.com/v1/forecast?latitude=-1.9441&longitude=30.0619&current=temperature_2m&timezone=Africa%2FKigali"
      )
      setTemperature(data.current.temperature_2m)
    } catch (err) {
      setError(err.message || "Unable to load weather.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadWeather()
  }, [])

  return (
    <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-sky-50 to-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-sky-100 p-3 text-[#B7791F]">
          <CloudSun size={24} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Kigali Weather
          </h2>
          <p className="flex items-center gap-1 text-sm text-slate-500">
            <MapPin size={14} />
            Kigali, Rwanda
          </p>
        </div>
      </div>

      {loading && (
        <div role="status" className="animate-pulse">
          <div className="h-12 w-32 rounded-lg bg-slate-200" />
          <p className="mt-3 text-sm text-slate-500">
            Loading current temperature...
          </p>
        </div>
      )}

      {error && (
        <div role="alert" className="space-y-3">
          <p className="text-sm text-red-600">{error}</p>
          <button
            onClick={loadWeather}
            className="text-sm font-semibold text-[#B7791F]"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && temperature !== null && (
        <div className="flex items-center gap-4">
          <Thermometer size={35} className="text-sky-600" />
          <div>
            <p className="text-5xl font-bold tracking-tight text-slate-800">
              {temperature}°C
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Current temperature
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={loadWeather}
        disabled={loading}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#B7791F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#925F18] disabled:opacity-50"
      >
        <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
        Refresh weather
      </button>
    </section>
  )
}
