import express from 'express';
import { loginUser, registerUser, verifyOtp } from '../controllers/authControllers.js';

const router = express.Router();

router.post('/api/login/', loginUser)
router.post('/api/register/', registerUser)
router.post('/api/verifyOtp/', verifyOtp)

export default router;