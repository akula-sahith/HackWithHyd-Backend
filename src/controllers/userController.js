import User from "../models/User.js";
import { customersApi } from "../config/flexprice.js";

// Create User
export const createUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    await customersApi.customersPost({
      customer: {
        externalId: user._id.toString(),
        name: user.name,
        email: user.email,
        metadata: { credits: 50 },
      },
    });

    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get user by Firebase UID
export const getUserByUid = async (req, res) => {
  try {
    const user = await User.findOne({ firebaseUid: req.params.uid });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
