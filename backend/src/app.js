const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Parse cookies from incoming requests
app.use(cookieParser());
app.use(cors({
    origin: [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ],
    credentials: true
}));

const authRouter = require("./routes/auth.routes.js");
const interviewRouter = require("./routes/interview.routes.js")

app.use("/api/auth",authRouter);
app.use("/api/interview", interviewRouter);

module.exports = app;