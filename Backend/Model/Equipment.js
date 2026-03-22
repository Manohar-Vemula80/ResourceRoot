import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: String,
    available: { type: Boolean, default: true },
    underMaintenance: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Equipment", equipmentSchema);
