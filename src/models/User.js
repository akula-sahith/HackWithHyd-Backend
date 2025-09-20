import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firebaseUid: {
      type: String,
      required: true,
      unique: true, // one user per firebase UID
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    mobile: {
      type: String,
      required: true,
    },
    userType: {
      type: String,
      enum: ["startup", "student_organizer"], // prototype supports only these
      required: true,
    },
    credits: {
      type: Number,
      default: 15, // initial free credits
    },
  },
  { timestamps: true } // adds createdAt & updatedAt
);

export default mongoose.model("User", userSchema);
