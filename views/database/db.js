
const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "AirlineReservationSystem"
});

module.exports = connection;
