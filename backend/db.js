const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "shortline.proxy.rlwy.net",
    user: "root",
    password: "SkUJJWYnYvVMjWdeACikIOdzKHbsaHgy",
    database: "railway",
    port: 23510
});

connection.connect((err) => {
    if (err) {
        console.log("Database Connection Failed!");
        console.log(err);
    } else {
        console.log("Connected to Railway MySQL!");
    }
});

module.exports = connection;