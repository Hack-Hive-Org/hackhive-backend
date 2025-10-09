import express = require("express");
require("dotenv").config();
const runMigrations = require("./migrations/runMigrations");
const app = express();

async function startMigrations(){
    if(process.env.NODE_ENV === "test"){
        return;
    }
    try {
        await runMigrations();
    } catch (error) {
        console.error("Error running migrations:", error);
        process.exit(1); // Exit the process with an error code
    }
}
startMigrations();

const PORT = 5000;
app.listen(PORT, ()=>{
    console.log("App started");
})