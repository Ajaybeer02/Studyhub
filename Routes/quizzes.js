import express from "express";
import Quiz from "../Models/quiz.js";

const router = express.Router();

// Get quizzes by category
router.get("/:category", async (req, res) => {
  try {
    const category = req.params.category;
    const questions = await Quiz.find({ category }).limit(20);
    res.json(questions);
  } catch (err) {
    console.error("Error fetching quizzes:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
