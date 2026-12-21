import "dotenv/config";
import mongoose from "mongoose";
import CreditCost from "../models/creditCost.model.js";

const DEFAULT_CREDIT_COSTS = [
    { agent: "chat", cost: 20 },
    { agent: "search", cost: 20 },
    { agent: "coding", cost: 20 },
    { agent: "pdf", cost: 20 },
    { agent: "ppt", cost: 20 },
    { agent: "vision", cost: 20 },
    { agent: "image", cost: 20 }
];

if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not defined");
}

try {
    await mongoose.connect(process.env.MONGO_URI);

    const result = await CreditCost.bulkWrite(
        DEFAULT_CREDIT_COSTS.map(({ agent, cost }) => ({
            updateOne: {
                filter: { agent },
                update: { $setOnInsert: { agent, cost } },
                upsert: true
            }
        }))
    );

    console.log(`Credit cost seed complete: ${result.upsertedCount} inserted, existing costs preserved.`);
} finally {
    await mongoose.disconnect();
}
