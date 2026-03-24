import express from "express";
import { loginOrSignup, refreshToken } from "../controller/user.js";

const router = express.Router();

router.post("/login", loginOrSignup);
router.post("/refresh", refreshToken);

export default router;