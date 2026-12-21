import "dotenv/config";
import mongoose from "mongoose";
import Plan from "../models/plan.model.js";

const DEFAULT_PLANS = [
    { id: "free", name: "Free", amount: 0, credits: 100, validity: 30, active: true },
    { id: "starter", name: "Starter", amount: 199, credits: 500, validity: 30, active: true },
    { id: "pro", name: "Pro", amount: 499, credits: 1000, validity: 30, active: true }
];

if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not defined");
}

try {
    await mongoose.connect(process.env.MONGO_URI);
    const result = await Plan.bulkWrite(
        DEFAULT_PLANS.map((entry) => ({
            updateOne: {
                filter: { id: entry.id },
                update: { $setOnInsert: entry },
                upsert: true
            }
        }))
    );
    console.log(`Plan seed complete: ${result.upsertedCount} inserted, existing plans preserved.`);
} finally {
    await mongoose.disconnect();
}
