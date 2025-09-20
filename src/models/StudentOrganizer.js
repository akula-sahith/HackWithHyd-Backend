import mongoose from "mongoose";

const studentOrganizerSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    eventName: { type: String, required: true },
    initialBudget: { type: Number, required: true },
    sponsorshipAmount: { type: Number, default: 0 },
    prizePool: { type: Number, default: 0 },
    marketingBudget: { type: Number, default: 0 },
    otherExpenses: { type: Number, default: 0 },
    organizerCount: { type: Number, default: 0 },
    ticketPrice: { type: Number, default: 0 },
    expectedAttendees: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("StudentOrganizer", studentOrganizerSchema);
