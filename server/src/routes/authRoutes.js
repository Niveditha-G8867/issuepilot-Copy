import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();
const fail = (res, code, error) => res.status(code).json({ success: false, error });
const send = (res, user) => res.json({
  success: true,
  data: { name: user.name, token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' }) },
});

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, teamCode } = req.body;
    if (!process.env.TEAM_CODE || teamCode !== process.env.TEAM_CODE) return fail(res, 403, 'Wrong team code');
    if (![name, email, password].every((v) => typeof v === 'string' && v.trim()) || password.length < 6)
      return fail(res, 400, 'Name, email and a 6+ character password are required');
    if (await User.findOne({ email: email.trim().toLowerCase() })) return fail(res, 409, 'Email already registered');
    send(res, await User.create({ name, email, password: await bcrypt.hash(password, 10) }));
  } catch (error) { next(error); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (typeof email !== 'string' || typeof password !== 'string') return fail(res, 400, 'Email and password are required');
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.password))) return fail(res, 401, 'Wrong email or password');
    send(res, user);
  } catch (error) { next(error); }
});

export default router;