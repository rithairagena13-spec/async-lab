export function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

export async function countdown(n) {
  for (let number = n; number >= 1; number--) {
    console.log(number)
    await wait(1000)
  }

  console.log("Go!")
}

export function coinFlip() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = Math.random() < 0.5 ? "heads" : "tails"

      if (result === "heads") {
        resolve(result)
      } else {
        reject(result)
      }
    }, 300)
  })
}