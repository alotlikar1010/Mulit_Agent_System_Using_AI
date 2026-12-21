import redis from "../../../shared/redis/redis.js";
import AgentLimit from "../models/agentLimit.model.js";

export const checkAgentLimit = async (userId, agent) => {
    const limitConfig = await AgentLimit.findOne({ agent }).lean();
    if (!limitConfig) {
        const error = new Error(`Rate limit configuration not found for ${agent}.`);
        error.status = 500;
        error.data = {
            success: false,
            agent,
            message: `Rate limit configuration is missing for ${agent}. Run the agent limit seed script.`
        };
        throw error;
    }

    const { maxRequests, windowSeconds } = limitConfig;
    const key = `rate:${userId}:${agent}`;
    const count = await redis.incr(key);
    if (count === 1) {
        await redis.expire(key, windowSeconds);
    }

    const ttl = await redis.ttl(key);
    if (count > maxRequests) {
        const minutes = Math.floor(ttl / 60);
        const seconds = ttl % 60;
        const time = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
        const windowHours = windowSeconds / 3600;
        const windowLabel = windowHours >= 1
            ? `${windowHours} ${windowHours === 1 ? "hour" : "hours"}`
            : `${windowSeconds / 60} minutes`;

        const error = new Error(`Rate limit exceeded for ${agent}.`);
        error.status = 429;
        error.data = {
            success: false,
            agent,
            limit: maxRequests,
            remainingTime: ttl,
            retryAfter: time,
            message: `You have reached the ${agent} limit (${maxRequests} requests/${windowLabel}). Try again in ${time}.`
        };
        throw error;
    }

    return {
        remaining: maxRequests - count,
        limit: maxRequests
    };
};
