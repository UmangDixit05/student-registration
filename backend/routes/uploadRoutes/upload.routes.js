// src/routes/uploadRoutes.js
import express from "express";
import { upload } from "../../middlewares/upload.middleware.js";
import { uploadFiles } from "../../controllers/handleProofs/upload.controller.js";

const router = express.Router();

router.post(
  "/upload",
  upload.fields([
    { name: "aadhar", maxCount: 1 },
    { name: "cetMarks", maxCount: 1 },
    { name: "jeeMarks", maxCount: 1 },
  ]),
  uploadFiles
);

export default router;
