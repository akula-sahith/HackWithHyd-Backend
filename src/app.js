import express from "express";
import connectDB from "./config/db.js";
import cors from "cors";

import userRoutes from "./routes/userRoutes.js";
import startupRoutes from "./routes/startupRoutes.js";
import studentOrganizerRoutes from "./routes/studentOrganizerRoutes.js";
import calculateRoutes from "./routes/calculateRoutes.js";

// Connect to MongoDB
connectDB();

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello World from Express + MongoDB 🚀");
});

// Routes
app.use("/user", userRoutes);
app.use("/startup", startupRoutes);
app.use("/studentorg", studentOrganizerRoutes);
app.use("/simulate", calculateRoutes);

export default app;
