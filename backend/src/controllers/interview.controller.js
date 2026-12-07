const { PDFParse } = require("pdf-parse");
const mongoose = require("mongoose");

const generateInterviewReport = require("../services/ai.services");
const interviewReportModel = require("../models/interviewReport.model");

async function generateInterVieReport(req, res) {
    let parser;

    try {
        // 1. Get uploaded resume PDF
        const resumeFile = req.file;

        if (!resumeFile) {
            return res.status(400).json({
                message: "Please upload your resume PDF"
            });
        }

        // 2. Get self-description and job description
        const { selfDescription, jobDescription } = req.body;
        console.log("BODY:", req.body);
        console.log("SELF DESCRIPTION:", selfDescription);
        console.log("JOB DESCRIPTION:", jobDescription);

        if (!selfDescription || !jobDescription) {
            return res.status(400).json({
                message: "Self-description and job description are required"
            });
        }

        // 3. Extract text from PDF using pdf-parse v2
        parser = new PDFParse({
            data: resumeFile.buffer
        });

        const resumeData = await parser.getText();
        const resumeContent = resumeData.text;

        if (!resumeContent || !resumeContent.trim()) {
            return res.status(400).json({
                message: "Could not extract text from the uploaded PDF"
            });
        }

        // 4. Generate interview report using AI
        const interviewReportByAI = await generateInterviewReport({
            resume: resumeContent,
            selfDescription,
            jobDescription
        });

        // 5. Save interview report in MongoDB
        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeContent,
            selfDescription,
            jobDescription,
            ...interviewReportByAI
        });

        // 6. Send successful response
        return res.status(201).json({
            message: "Interview report generated successfully!",
            report: interviewReport
        });

    } catch (error) {
        console.error("Interview Report Error:", error);

        return res.status(500).json({
            message: "Failed to generate interview report",
            error: error.message
        });

    } finally {
        // 7. Release PDF parser resources
        if (parser) {
            await parser.destroy();
        }
    }
}


// Get all reports belonging to the logged-in user
async function getMyReports(req, res) {
    try {
        const reports = await interviewReportModel
            .find({ user: req.user.id })
            .select("jobDescription matchScore createdAt")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Reports fetched successfully",
            reports
        });

    } catch (error) {
        console.error("Get My Reports Error:", error);

        return res.status(500).json({
            message: "Failed to fetch reports"
        });
    }
}


// Get one particular report
async function getInterviewReportById(req, res) {
    try {
        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid report ID"
            });
        }

        // Find report belonging to the logged-in user
        const report = await interviewReportModel.findOne({
            _id: id,
            user: req.user.id
        }).select("-resume");

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        return res.status(200).json({
            message: "Report fetched successfully",
            report
        });

    } catch (error) {
        console.error("Get Interview Report Error:", error);

        return res.status(500).json({
            message: "Failed to fetch interview report"
        });
    }
}

module.exports = {
    generateInterVieReport,
    getMyReports,
    getInterviewReportById
};