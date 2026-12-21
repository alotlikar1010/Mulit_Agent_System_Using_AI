import mongoose from "mongoose";

const agentLimitSchema = new mongoose.Schema({
    agent: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    maxRequests: {
        type: Number,
        required: true,
        min: 1
    },
    windowSeconds: {
        type: Number,
        required: true,
        min: 1
    }
}, {
    timestamps: true
});

const AgentLimit = mongoose.model("AgentLimit", agentLimitSchema);
export default AgentLimit;
