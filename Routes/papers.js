import express from 'express';
const router = express.Router();

// Dummy papers
let papers = [
  { id: 1, subject: 'Math', year: 2021, file: '/papers/math_2021.pdf' },
  { id: 2, subject: 'Physics', year: 2022, file: '/papers/physics_2022.pdf' },
];

// GET all papers
router.get('/', (req, res) => {
  res.json(papers);
});

export default router;
