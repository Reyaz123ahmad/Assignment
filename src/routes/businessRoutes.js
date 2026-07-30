import express from 'express';
import { register, login } from '../controllers/businessController.js';

const router = express.Router();

router.post('/business/register', register);
router.post('/business/login', login);

export default router;