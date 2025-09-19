require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const mongoose = require("mongoose");

const app = express();

const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";

connectDB(process.env.MONGO_URI);

app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}));

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => res.send("MERN Auth Backend"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
