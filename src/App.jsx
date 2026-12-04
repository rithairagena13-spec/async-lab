
import { Zap, Code2, GitBranch } from "lucide-react"
import EventLoopDemo from "./components/EventLoopDemo"
import PromisesPlayground from "./components/PromisesPlayground"
import QuoteWidget from "./components/QuoteWidget"
import ProductsGrid from "./components/ProductsGrid"
import WeatherWidget from "./components/WeatherWidget"
import ParallelRequests from "./components/ParallelRequests"

export default function App() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-slate-950 px-6 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-500 p-3">
              <Zap size={25} />
            </div>
            <span className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
              Week 5 · Day 4
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Async Lab
          </h1>

          <p className="mt-4 max-w-2xl text-slate-300">
            Explore JavaScript asynchronous programming through
            Promises, async/await, the event loop, and real-world API requests.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
              <Code2 size={16} />
              React
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2">
              JavaScript
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2">
              Fetch API
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-10 px-6 py-10">
        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-slate-800">
              01. Understanding the Event Loop
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Observe synchronous execution, microtasks, and timers.
            </p>
          </div>
          <EventLoopDemo />
        </section>

        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-slate-800">
              02. Working with Promises
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Practice countdowns, resolving, rejecting, and error handling.
            </p>
          </div>
          <PromisesPlayground />
        </section>

        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-slate-800">
              03. Fetching Data from APIs
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Explore real API data with loading and error states.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <QuoteWidget />
            <WeatherWidget />
          </div>

          <div className="mt-6">
            <ProductsGrid />
          </div>
        </section>

        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-slate-800">
              04. Parallel Requests
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Compare Promise.all() with Promise.allSettled().
            </p>
          </div>
          <ParallelRequests />
        </section>
      </div>

      <footer className="border-t border-slate-200 bg-white px-6 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-sm text-slate-500 sm:flex-row">
          <p>Async Lab · Week 5 Day 4</p>
          <p className="flex items-center gap-2">
            Built with React <GitBranch size={15} />
          </p>
        </div>
      </footer>
    </main>
  )
}
