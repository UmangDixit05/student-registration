import express from "express";
import { studentSeatNo } from "../controllers/marksDetails/studentSeatNo.controller.js";
import { cetMarks, jeeMarks } from "../controllers/marksDetails/getMarks.controller.js";

const router = express.Router();

router.patch("/updateSeat", studentSeatNo);
router.get("/cetMarks",cetMarks);
router.get("/jeeMarks",jeeMarks);

export default router;