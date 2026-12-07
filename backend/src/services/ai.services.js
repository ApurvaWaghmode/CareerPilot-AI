const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");

// Initialize Gemini AI
const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});








// Interview Report Zod Schema
const interviewReportSchema = z.object({

    // Resume and job match score
    matchScore: z.number()
        .min(0)
        .max(100)
        .describe("A score between 0 and 100 indicating how well the candidate's resume matches the job description."),

    // Technical interview questions
    technicalQuestions: z.array(
        z.object({
            question: z.string()
                .describe("Technical question that can be asked during the interview."),

            intention: z.string()
                .describe("The interviewer's intention behind asking this question."),

            answer: z.string()
                .describe("Suggested answer explaining important points, concepts and approaches.")
        })
    )
        .min(5)
        .max(15)
        .describe("Technical interview questions based on the job description and candidate's resume."),

    // Behavioral interview questions
    behavioralQuestions: z.array(
        z.object({
            question: z.string()
                .describe("Behavioral question that can be asked during the interview."),

            intention: z.string()
                .describe("What the interviewer wants to evaluate through this question."),

            answer: z.string()
                .describe("Suggested answer using relevant examples, experiences and the STAR method.")
        })
    ).describe("Behavioral questions to evaluate communication, teamwork, leadership and problem-solving skills."),

    // Candidate's skill gaps
    skillGaps: z.array(
        z.object({
            skill: z.string()
                .describe("A missing or weak technical or professional skill identified in the candidate's profile."),

            severity: z.enum(["low", "medium", "high"])
                .describe("Importance of improving this skill. Low means minor improvement, medium means moderate improvement and high means a major skill gap.")
        })
    ).describe("Skills the candidate needs to improve to meet the job requirements."),

    // Day-wise preparation plan
    preparationPlan: z.array(
        z.object({
            day: z.number()
                .int()
                .positive()
                .describe("Sequential preparation day number, starting from 1."),

            focus: z.string()
                .describe("Main topic or skill to focus on during this day."),

            tasks: z.array(z.string())
                .describe("Specific learning activities, coding exercises and revision tasks to complete.")
        })
    ).describe("Personalized day-wise interview preparation roadmap based on identified skill gaps.")

});


// Generate Interview Report
async function generateInterviewReport({
    resume,
    selfDescription,
    jobDescription
}) {

    try {

        // Create prompt
        const prompt = `
            Generate a detailed interview preparation report using the following information.

            RESUME:
            ${resume}

            SELF DESCRIPTION:
            ${selfDescription}

            JOB DESCRIPTION:
            ${jobDescription}

            IMPORTANT INSTRUCTIONS:

            1. Calculate a realistic match score between 0 and 100.

            2. Generate 5 to 15 technical interview questions.
               Each question must contain:
               - question
               - intention
               - answer

            3. Generate relevant behavioral interview questions.
               Each question must contain:
               - question
               - intention
               - answer

            4. Identify the candidate's missing or weak skills.
               Each skill gap must contain:
               - skill
               - severity (low, medium, high)

            5. Create a personalized day-wise preparation plan.
               Each day must contain:
               - day
               - focus
               - tasks (array of strings)

            6. Use the exact camelCase property names from the schema.

            7. Do not return arrays of simple strings where objects are expected.

            8. Do not omit any required property.

            9. Return valid JSON matching the provided schema.
        `;


        // Convert Zod schema into JSON Schema
        const jsonSchema = z.toJSONSchema(interviewReportSchema);


        // Generate structured response using Gemini
        const response = await ai.models.generateContent({

            model: "gemini-3.5-flash-lite",

            contents: prompt,

            config: {
                responseMimeType: "application/json",
                responseJsonSchema: jsonSchema
            }

        });


        // Parse Gemini JSON response
        if (!response.text) {
            throw new Error("Gemini returned an empty response.");
        }

        const parsedResponse = JSON.parse(response.text);


        // Validate response using Zod
        const validatedReport = interviewReportSchema.parse(parsedResponse);


        // Return validated report
        return validatedReport;


    } catch (error) {

        console.error("Interview Report Generation Error:", error);

        throw error;

    }

}


// Export function
module.exports = generateInterviewReport;