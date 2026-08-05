import Redis from "ioredis"

const globalForRedis = globalThis as unknown as {
  redis: Redis | undefined
}

export const redis =
  globalForRedis.redis ??
  new Redis(process.env.REDIS_URL!, {
    maxRetriesPerRequest: null, // <-- Add this

    retryStrategy(times) {
      if (times > 10) {
        console.error("Redis: could not reconnect after 10 attempts")
        return null
      }
      return times * 500
    },

    reconnectOnError(err) {
      console.error("Redis connection error:", err.message)
      return true
    },
  })

if (process.env.NODE_ENV === "development") {
  redis.on("connect", () => console.log("Redis: connected"))
  redis.on("error", (err) => console.error("Redis error:", err.message))
  redis.on("reconnecting", () => console.log("Redis: reconnecting..."))
}

if (process.env.NODE_ENV !== "production") {
  globalForRedis.redis = redis
}