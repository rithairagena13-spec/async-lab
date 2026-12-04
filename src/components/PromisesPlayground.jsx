
import { useState } from "react"
import { Play, Timer, Coins } from "lucide-react"
import { wait, coinFlip } from "../utils/asyncHelpers"

export default function PromisesPlayground() {
  const [count, setCount] = useState(5)
  const [currentNumber, setCurrentNumber] = useState(null)
  const [countdownMessage, setCountdownMessage] = useState("")
  const [counting, setCounting] = useState(false)
  const [promiseMessage, setPromiseMessage] = useState("")
  const [asyncMessage, setAsyncMessage] = useState("")
  const [flipping, setFlipping] = useState(false)

  async function startCountdown() {
    setCounting(true)
    setCountdownMessage("Starting...")

    for (let number = count; number >= 1; number--) {
      setCurrentNumber(number)
      setCountdownMessage(`Counting: ${number}`)
      console.log(number)
      await wait(1000)
    }

    setCurrentNumber(null)
    setCountdownMessage("Go!")
    console.log("Go!")
    setCounting(false)
  }

  function flipWithThenCatch() {
    setFlipping(true)
    setPromiseMessage("Flipping coin...")

    coinFlip()
      .then((result) => {
        setPromiseMessage(`Success: ${result}`)
      })
      .catch((error) => {
        setPromiseMessage(`Rejected: ${error}`)
      })
      .finally(() => {
        setFlipping(false)
      })
  }

  async function flipWithAsyncAwait() {
    setAsyncMessage("Flipping coin...")

    try {
      const result = await coinFlip()
      setAsyncMessage(`Success: ${result}`)
    } catch (error) {
      setAsyncMessage(`Caught error: ${error}`)
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-800">
          Promises Playground
        </h2>
        <p className="text-sm text-slate-500">
          Practice async/await, resolve, reject, then and catch.
        </p>
      </div>

      <div className="mb-8 rounded-xl bg-slate-50 p-5">
        <div className="mb-4 flex items-center gap-2">
          <Timer className="text-indigo-600" />
          <h3 className="font-semibold text-slate-800">
            Async Countdown
          </h3>
        </div>

        <label className="mb-2 block text-sm text-slate-600">
          Starting number
        </label>

        <input
          type="number"
          min="1"
          max="20"
          value={count}
          disabled={counting}
          onChange={(event) => {
            const value = Number(event.target.value)
            setCount(Math.min(20, Math.max(1, value)))
          }}
          className="mb-4 w-24 rounded-lg border border-slate-300 bg-white px-3 py-2"
        />

        <div className="mb-4 text-3xl font-bold text-indigo-700">
          {(currentNumber ?? countdownMessage) || "Ready"}
        </div>

        <button
          type="button"
          onClick={startCountdown}
          disabled={counting}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          <Play size={16} />
          {counting ? "Counting..." : "Start Countdown"}
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-5">
          <div className="mb-4 flex items-center gap-2">
            <Coins className="text-amber-600" />
            <h3 className="font-semibold text-slate-800">
              then() and catch()
            </h3>
          </div>

          <p className="mb-4 text-sm text-slate-500">
            Handle a resolved or rejected coin flip.
          </p>

          <button
            type="button"
            onClick={flipWithThenCatch}
            disabled={flipping}
            className="rounded-xl bg-amber-500 px-4 py-3 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-50"
          >
            Flip Coin
          </button>

          {promiseMessage && (
            <p role="status" className="mt-4 text-sm font-medium text-slate-700">
              {promiseMessage}
            </p>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 p-5">
          <div className="mb-4 flex items-center gap-2">
            <Coins className="text-emerald-600" />
            <h3 className="font-semibold text-slate-800">
              async/await and try/catch
            </h3>
          </div>

          <p className="mb-4 text-sm text-slate-500">
            Handle the same coin flip with try/catch.
          </p>

          <button
            type="button"
            onClick={flipWithAsyncAwait}
            className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Flip Coin
          </button>

          {asyncMessage && (
            <p role="status" className="mt-4 text-sm font-medium text-slate-700">
              {asyncMessage}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
