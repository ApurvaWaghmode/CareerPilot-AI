
require("dotenv").config();

const app = require("./src/app.js");
const connectToDb = require("./src/config/database.js");

const port = process.env.PORT || 4000;

// Backend health check route
app.get("/", (req, res) => {
    res.send("CareerPilot AI Backend is running!");
});

async function startServer() {
    try {
        await connectToDb();

        app.listen(port, () => {
            console.log(`App is listening on port ${port}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();
