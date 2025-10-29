import express from 'express';
import Note from '../Models/note.js'; // MongoDB model

const router = express.Router();

// ✅ GET all notes
router.get('/', async (req, res) => {
  const notes = await Note.find().sort({ createdAt: -1 });
  res.json(notes);
});

// ✅ POST new note
router.post('/', async (req, res) => {
  try {
    const { subject, title, content } = req.body;
    const note = new Note({ subject, title, content });
    await note.save();
    res.status(201).json(note);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ DELETE note by ID
router.delete('/:id', async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
