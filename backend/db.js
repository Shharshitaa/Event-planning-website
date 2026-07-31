const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "2209",     
    database: "eventora"
});

connection.connect((err) => {
    if (err) {
        console.log("Database Connection Failed!");
        console.log(err);
    } else {
        console.log("Connected to MySQL Database!");
    }
});

module.exports = connection;