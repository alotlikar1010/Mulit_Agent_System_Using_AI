import mongoose from "mongoose";

const creditCostSchema = new mongoose.Schema({
    agent: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    cost: {
        type: Number,
        required: true,
        min: 0
    }
}, {
    timestamps: true
});

const CreditCost = mongoose.model("CreditCost", creditCostSchema);
export default CreditCost;
