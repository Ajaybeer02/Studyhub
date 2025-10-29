import express from "express";
import Timetable from "../Models/timetable.js";

const router = express.Router();

// Get timetable by day
router.get("/:day", async (req, res) => {
  try {
    const day = req.params.day;
    const entries = await Timetable.find({ day });
    res.json(entries);
  } catch (err) {
    console.error("Error fetching timetable:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
