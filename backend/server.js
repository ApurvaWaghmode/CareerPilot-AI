require("dotenv").config();
const express = require("express");
const app = require("./src/app.js");
const connectToDb = require("./src/config/database.js");
const port = process.env.PORT || 4000;
// const invokeGeminiAi = require("./src/services/ai.services.js")
//const {resume, selfDescription, jobDescription} = require("./src/services/temp.js");


// invokeGeminiAi();

// async function testReport() {
//     try {
//         const report = await generateInterviewReport({
//             resume,
//             selfDescription,
//             jobDescription
//         });

//         console.log("Generated Interview Report:", report);

//     } catch (error) {
//         console.error("Failed to generate report:", error.message);
//     }
// }

//testReport();


async function startServer() {
    try {
        await connectToDb();

        app.get("/", (req, res) => {
        res.send("CareerPilot AI Backend is running!");
    });

        app.listen(port, () => {
            console.log(`App is listening on port ${port}`);
        });


    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();