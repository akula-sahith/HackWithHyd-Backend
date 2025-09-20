import express from "express";
import { createUser, getUsers, getUserByUid } from "../controllers/userController.js";

const router = express.Router();

router.post("/create", createUser);
router.get("/get", getUsers);
router.get("/get/:uid", getUserByUid);

export default router;
