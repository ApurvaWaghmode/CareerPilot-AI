const mongoose = require("mongoose");


/**
 * Interview Report Schema:
 * - Job description
 * - Resume text
 * - Self description
 * - Match score (0–100)
 * - Technical questions: [{ question, intention, answer }]
 * - Behavioral questions: [{ question, intention, answer }]
 * - Skill gaps: [{ skill, severity (low, medium, high) }]
 * - Preparation plan: [{ day, focus, tasks[] }]
 */


// Technical Questions Schema
const technicalQuestionSchema = new mongoose.Schema(
    {
        question: {
            type: String,
            required: true
        },
        intention: {
            type: String,
            required: [true, "Intention is required"]
        },
        answer: {
            type: String,
            required: [true, "Answer is required"]
        }
    },
    {
        _id: false
    }
);

// Behavioral Questions Schema
const behavioralQuestionSchema = new mongoose.Schema(
    {
        question: {
            type: String,
            required: true
        },
        intention: {
            type: String,
            required: [true, "Intention is required"]
        },
        answer: {
            type: String,
            required: [true, "Answer is required"]
        }
    },
    {
        _id: false
    }
);

// Skill Gap Schema
const skillGapSchema = new mongoose.Schema(
    {
        skill: {
            type: String,
            required: [true, "Skill is required"]
        },
        severity: {
            type: String,
            enum: ["low", "medium", "high"],
            required: true
        }
    },
    {
        _id: false
    }
);

// Preparation Plan Schema
const preparationPlanSchema = new mongoose.Schema(
    {
        day: {
            type: Number,
            required: [true, "Day is required"]
        },
        focus: {
            type: String,
            required: [true, "Focus is required"]
        },
        tasks: [
            {
                type: String,
                required: [true, "Task is required"]
            }
        ]
    },
    {
        _id: false
    }
);

// Main Interview Report Schema
const interviewReportSchema = new mongoose.Schema(
    {
        jobDescription: {
            type: String,
            required: [true, "Job description is required"]
        },

        resume: {
            type: String
        },

        selfDescription: {
            type: String
        },

        matchScore: {
            type: Number,
            min: 0,
            max: 100
        },

        technicalQuestions: [technicalQuestionSchema],

        behavioralQuestions: [behavioralQuestionSchema],

        skillGaps: [skillGapSchema],

        preparationPlan: [preparationPlanSchema],
        user : {
            type : mongoose.Schema.Types.ObjectId,
            ref: "users"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("InterviewReport", interviewReportSchema);