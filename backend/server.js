require("dotenv").config();
const express = require("express");
const app = require("./src/app.js");
const connectToDb = require("./src/config/database.js");
const port = process.env.PORT || 4000;
// const invokeGeminiAi = require("./src/services/ai.services.js")
//const {resume, selfDescription, jobDescription} = require("./src/services/temp.js");
const generateInterviewReport = require("./src/services/ai.services.js");


connectToDb()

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

app.get("/", (req, res) => {
    console.log("Working");
    res.send("Hello World");
});


app.listen(port, () => {
    console.log(`App is listening on port ${port}`);
});