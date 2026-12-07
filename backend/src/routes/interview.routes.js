const express = require("express");

const authMiddleware = require("../middlewares/auth.middleware");
const interviewController = require("../controllers/interview.controller.js");

const upload = require("../middlewares/file.middleware.js");

const interviewRouter = express.Router();


// Generate new report
interviewRouter.post(
    "/",
    authMiddleware.authUser,
    upload.single("resume"),
    interviewController.generateInterVieReport
);


// Get all reports of logged-in user
interviewRouter.get(
    "/my-reports",
    authMiddleware.authUser,
    interviewController.getMyReports
);


// Get particular report by ID
interviewRouter.get(
    "/:id",
    authMiddleware.authUser,
    interviewController.getInterviewReportById
);


module.exports = interviewRouter;