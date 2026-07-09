import express from 'express';

import { getUserResumes } from '../controllers/resumeControllers.js';
import { getUserById, loginUser, registerUser } from '../controllers/userControllers.js';
import { validateRegister, validateLogin } from '../middlewares/validate.js';
import { protect } from '../middlewares/authMiddleware.js';

const userRouter=express.Router();


userRouter.post('/register', validateRegister, registerUser);

userRouter.post('/login', validateLogin, loginUser);


userRouter.get('/data',protect , getUserById);

userRouter.get('/resumes', protect, getUserResumes);


export default userRouter;
