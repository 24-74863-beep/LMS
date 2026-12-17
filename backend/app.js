import express from "express";
import cors from 'cors'
import 'dotenv/config';

import bookRoutes from './routes/bookRoute.js';
import studentRoutes from './routes/studentRoute.js';
import pool from './config/db.js';
import userRoutes from './routes/userRoutes.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Logger tulad sa screenshot at nag-aalis ng aksidenteng space sa dulo ng URL
app.use((req, res, next) => {
    req.url = req.url.trim();
    console.log(`${req.path} ${req.method}`);
    next();
});

app.use('/book', bookRoutes);
app.use('/student', studentRoutes);
app.use('/user', userRoutes);
// Error handler para sigurado laging 500 Internal Server Error
app.use((err, req, res, next) => {
    console.error("Server Error:", err.message);
    res.status(500).json({
        error: err.message || "Internal Server Error"
    });
});

// Tinitingnan ang mga database at tables sa MySQL
const initDB = async () => {
    try {
        // Kung sakaling maling data type (INT imbes na VARCHAR) ang table, aayusin natin
        try {
            const [cols] = await pool.query("SHOW COLUMNS FROM `user` LIKE 'name'");
            if (cols.length > 0 && cols[0].Type.toLowerCase().startsWith('int')) {
                await pool.query("DROP TABLE `user`");
                console.log("[DATABASE] Inayos ang user table structure...");
            }
        } catch (e) {}

        await pool.query(`
            CREATE TABLE IF NOT EXISTS user (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL
            )
        `);

        const [databases] = await pool.query("SHOW DATABASES");
        const dbNames = databases.map(d => Object.values(d)[0]);
        console.log("\n========================================");
        console.log("LISTAHAN NG DATABASES SA MYSQL MO:");
        console.log(dbNames.join(", "));

        const [tables] = await pool.query("SHOW TABLES");
        const tableNames = tables.map(t => Object.values(t)[0]);
        console.log("MGA TABLES SA LOOB NG 'library_db':");
        console.log(tableNames.length > 0 ? tableNames.join(", ") : "(Walang tables)");
        console.log("========================================\n");
    } catch (err) {
        console.error("Database check error:", err.message);
    }
};

initDB();

try {
    const port = 3000;
    app.listen(port, () => {
        console.log(`listening to port ${port}...`);
    });
} catch(e) {
    console.log(e);
}