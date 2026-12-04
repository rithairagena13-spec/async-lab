
import { useState } from "react"
import { Play, RotateCcw } from "lucide-react"

export default function EventLoopDemo() {
  const [logs, setLogs] = useState([])

  function runDemo() {
    setLogs([])

    const output = []

    function log(value) {
      output.push(value)
      setLogs([...output])
    }

    // Prediction: 1, 4, 6, 3, 5, 2

    console.log(1)
    log(1)

    setTimeout(() => {
      console.log(2)
      log(2)
    }, 0)

    Promise.resolve().then(() => {
      console.log(3)
      log(3)
    })

    ;(async () => {
      console.log(4)
      log(4)

      await null

      console.log(5)
      log(5)
    })()

    console.log(6)
    log(6)
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-800">
          JavaScript Event Loop
        </h2>
        <p className="text-sm text-slate-500">
          Observe synchronous execution, microtasks, and timers.
        </p>
      </div>

      <div className="mb-5 rounded-xl bg-slate-900 p-5 font-mono text-sm text-green-400">
        <p>console.log(1)</p>
        <p>setTimeout(() ={">"} console.log(2), 0)</p>
        <p>Promise.resolve().then(() ={">"} console.log(3))</p>
        <p>async function: 4, await, 5</p>
        <p>console.log(6)</p>
      </div>

      <button
        type="button"
        onClick={runDemo}
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        <Play size={16} />
        Run Event Loop
      </button>

      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-slate-700">
            Execution Output
          </h3>

          <button
            type="button"
            onClick={() => setLogs([])}
            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600"
          >
            <RotateCcw size={14} />
            Clear
          </button>
        </div>

        {logs.length === 0 ? (
          <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
            Run the demo to see the execution order.
          </p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {logs.map((value, index) => (
              <div
                key={index}
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 font-bold text-indigo-700"
              >
                {value}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
