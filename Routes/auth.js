import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../Models/user.js';

const router = express.Router();

// JWT Authentication Middleware
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // Bearer token

  if (!token) return res.status(401).send('Access denied');

  try {
    const decoded = jwt.verify(token, 'secret123');
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).send('Invalid token');
  }
};

// ✅ Register route
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(409).send('User already exists');

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, email, password: hashedPassword });

    console.log('New user registered:', newUser.email); // Log new user registration

    res.status(201).json({ message: 'User registered', user: newUser });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).send('Server error');
  }
});

// ✅ Login route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).send('User not found');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).send('Invalid credentials');

    console.log(`User logged in: ${user.email} at ${new Date().toISOString()}`); // Log login event

    const token = jwt.sign({ id: user._id }, 'secret123', { expiresIn: '1d' });

    res.json({ message: 'Login successful', token });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).send('Server error');
  }
});

// 🔒 Protected route to get current user info
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password'); // exclude password
    if (!user) return res.status(404).send('User not found');

    res.json(user);
  } catch (err) {
    console.error('Get current user error:', err);
    res.status(500).send('Server error');
  }
});

export default router;
