export const sleep = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms))

export const withLatency = async (fn, ms) => {
  await sleep(ms)
  return fn()
}
