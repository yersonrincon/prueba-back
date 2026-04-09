const mysql = require('mysql2/promise');
require("dotenv").config();

const conexion = mysql.createPool({
    host: process.env.HOST,
    user: process.env.USER,
    database: process.env.DB_NAME,
    password: process.env.PASSWORD,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

conexion.executeSqlAsync = async function (sql) {
    const [rows] = await this.query(sql);
    return { rows }; // devuelve un objeto con 'rows'

};



module.exports = conexion;