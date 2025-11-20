import express from "express";
import { studentReg } from "../../controllers/studentAuth/studentReg.controller.js";
import { studentLogin } from "../../controllers/studentAuth/studentLogin.controller.js";

const router = express.Router();

router.post("/studentReg", studentReg);
router.post("/studentLogin", studentLogin);

export default router;