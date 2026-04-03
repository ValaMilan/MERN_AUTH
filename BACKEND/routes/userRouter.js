import {  forgotPassword, logout, register , resetPassword } from "../controllers/userController.js";
import express from 'express'
import { verifyOtp } from "../controllers/userController.js";
import { login } from "../controllers/userController.js";

import isAuthenticated from "../middlewares/auth.js";
import { getUser } from "../controllers/userController.js";

const router = express.Router();

router.post('/register' , register) ;
router.post('/otp-verification' ,verifyOtp ) ;
router.post('/login' , login);
router.get('/logout' , logout);
router.get('/me' ,isAuthenticated ,  getUser);
router.post("/password/forgot" , forgotPassword) ;
router.put("/password/reset/:token" , resetPassword) ;




export default router;


