import express from "express";
import path from "path";
import { config } from "./config/config.js";
import cookieParser from "cookie-parser";
import studentRoutes from "./routes/authRoutes/studentAuth.routes.js";
import marksDetailRoutes from "./routes/marksDetails.routes.js";
import uploadRoutes from "./routes/uploadRoutes/upload.routes.js";

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use("/api", studentRoutes);
app.use("/api", marksDetailRoutes);
app.use("/api", uploadRoutes);

app.get("/", (req, res) => {
    res.send('Hello from Backend');
});



const port = config.port;

app.listen(port, () => {
    console.log(`Server Running at port ${port}`);
});
