import "dotenv/config";
import mongoose from "mongoose";
import AgentLimit from "../models/agentLimit.model.js";

const DEFAULT_AGENT_LIMITS = [
    { agent: "chat", maxRequests: 20, windowSeconds: 7200 },
    { agent: "coding", maxRequests: 20, windowSeconds: 7200 },
    { agent: "pdf", maxRequests: 20, windowSeconds: 7200 },
    { agent: "ppt", maxRequests: 20, windowSeconds: 7200 },
    { agent: "image", maxRequests: 20, windowSeconds: 7200 },
    { agent: "search", maxRequests: 20, windowSeconds: 7200 }
];

if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not defined");
}

try {
    await mongoose.connect(process.env.MONGO_URI);
    const result = await AgentLimit.bulkWrite(
        DEFAULT_AGENT_LIMITS.map((entry) => ({
            updateOne: {
                filter: { agent: entry.agent },
                update: { $setOnInsert: entry },
                upsert: true
            }
        }))
    );
    console.log(`Agent limit seed complete: ${result.upsertedCount} inserted, existing limits preserved.`);
} finally {
    await mongoose.disconnect();
}
