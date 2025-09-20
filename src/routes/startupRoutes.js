import express from "express";
import { createStartup, getStartups, getStartupByUser } from "../controllers/startupController.js";

const router = express.Router();

router.post("/create", createStartup);
router.get("/get", getStartups);
router.get("/get/:userId", getStartupByUser);

export default router;
