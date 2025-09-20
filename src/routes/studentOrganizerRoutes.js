import express from "express";
import { createStudentOrganizer, getStudentOrganizers, getOrganizerByUser } from "../controllers/studentOrganizerController.js";

const router = express.Router();

router.post("/create", createStudentOrganizer);
router.get("/get", getStudentOrganizers);
router.get("/get/:userId", getOrganizerByUser);

export default router;
