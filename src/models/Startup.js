import mongoose from "mongoose";

const startupSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    initialAmount: {
      type: Number,
      required: true,
    },
    monthlyRevenue: {
      type: Number,
      default: 0,
    },
    monthlyExpenses: {
      type: Number,
      default: 0,
    },
    employeeCount: {
      type: Number,
      default: 0,
    },
    avgSalaryPerEmployee: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Startup", startupSchema);
