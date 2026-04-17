import express from "express";
import {
  signup,
  sendOTP,
  verifyOTPAndSignup,
  login,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/send-otp", sendOTP);
router.post("/verify-otp-signup", verifyOTPAndSignup);
router.post("/login", login);

export default router;
