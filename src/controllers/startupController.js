import Startup from "../models/Startup.js";

// Create Startup
export const createStartup = async (req, res) => {
  try {
    const startup = new Startup(req.body);
    await startup.save();
    res.status(201).json(startup);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all startups
export const getStartups = async (req, res) => {
  try {
    const startups = await Startup.find().populate("userId");
    res.json(startups);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get startup by UserId
export const getStartupByUser = async (req, res) => {
  try {
    const startup = await Startup.findOne({ userId: req.params.userId }).populate("userId");
    if (!startup) return res.status(404).json({ error: "Startup not found" });
    res.json(startup);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
