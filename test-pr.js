import { Queue } from "bullmq";
import IORedis from "ioredis";
import { config, logStructured } from "./config.js";

const connection = new IORedis({
  host: config.redis.host,
  port: config.redis.port,
  maxRetriesPerRequest: null,
});

export function createQueue() {
  logStructured("queue.created", { name: "ai-pr-reviews" });
  logStructured("queue.created", { name: "ai-pr-reviews" });
  logStructured("queue.created", { name: "ai-pr-reviews" });
  logStructured("queue.created", { name: "ai-pr-reviews" });

  return new Queue("ai-pr-reviews", {
    connection,
  });
}

