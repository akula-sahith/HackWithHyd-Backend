import express from "express";
import { simulateStartup, simulateStudentOrganizer } from "../controllers/calculateController.js";

const router = express.Router();

// POST /api/startup/simulate
router.post("/startup", simulateStartup);
router.post("/student", simulateStudentOrganizer);

export default router;
