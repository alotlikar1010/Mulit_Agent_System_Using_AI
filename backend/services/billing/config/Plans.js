import Plan from "../models/plan.model.js";

export const getPlanById = (id) => Plan.findOne({ id, active: true }).lean();
