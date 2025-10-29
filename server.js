// ================================
// StudyHub Server (ES Modules)
// ================================

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./db.js";

import notesRoutes from "./Routes/notes.js";
import papersRoutes from "./Routes/papers.js";
import quizzesRoutes from "./Routes/quizzes.js";
import timetableRoutes from "./Routes/timetable.js";
import authRoutes from "./Routes/auth.js";

// Support for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware to parse JSON request bodies
app.use(express.json());

// Serve static files from the root directory (frontend)
const frontendPath = __dirname;
console.log("📁 Serving static files from:", frontendPath);
app.use(express.static(frontendPath));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/papers", papersRoutes);
app.use("/api/quizzes", quizzesRoutes);
app.use("/api/timetable", timetableRoutes);

// Event tracking routes
app.post("/track", (req, res) => {
  console.log("📡 Event tracked:", req.body);
  res.sendStatus(200);
});
app.post("/api/track", (req, res) => {
  console.log("📡 Event tracked (API):", req.body);
  res.sendStatus(200);
});

// Serve .html files directly
app.get(/.*\.html$/, (req, res, next) => {
  const requestedFile = path.join(frontendPath, req.path);
  res.sendFile(requestedFile, (err) => {
    if (err) next();
  });
});

// Catch-all fallback to index.html (for SPA or unknown routes)
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ StudyHub running at http://localhost:${PORT}`);
});
