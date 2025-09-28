import dotenv from "dotenv"

dotenv.config({
    path: "./.env",
});

let myDB = process.env.database;

console.log("value: ", myDB)

console.log("Start of a Backend Project");