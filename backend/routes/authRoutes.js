import express from 'express';
import router from express.Router();
import { register, login } from '../controllers/authController';

router.post('/register', register);
router.post('/login', login);

