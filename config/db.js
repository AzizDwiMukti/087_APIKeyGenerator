const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",        // sesuaikan
    password: "",         // sesuaikan
    database: "praktikum7"
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to MySQL Database");
});

module.exports = db;
