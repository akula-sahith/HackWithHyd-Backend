import StudentOrganizer from "../models/StudentOrganizer.js";

// Create StudentOrganizer
export const createStudentOrganizer = async (req, res) => {
  try {
    const organizer = new StudentOrganizer(req.body);
    await organizer.save();
    res.status(201).json(organizer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all student organizers
export const getStudentOrganizers = async (req, res) => {
  try {
    const organizers = await StudentOrganizer.find().populate("userId");
    res.json(organizers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get student organizer by UserId
export const getOrganizerByUser = async (req, res) => {
  try {
    const organizer = await StudentOrganizer.findOne({ userId: req.params.userId }).populate("userId");
    if (!organizer) return res.status(404).json({ error: "Organizer not found" });
    res.json(organizer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
