const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRouter = require("./routes/auth.routes");

const app = express();

// ✅ BODY PARSER
app.use(express.json());

// ✅ COOKIE PARSER
app.use(cookieParser());

// ✅ CORS (VERY IMPORTANT 🔥)
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true
}));

// ✅ ROUTES
app.use("/api/auth", authRouter);

module.exports = app;