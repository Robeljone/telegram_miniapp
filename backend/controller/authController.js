const db = require("../config/db");
const verifyTelegram = require("../utils/verifyTelegram");
require("dotenv").config();

exports.telegramAuth = async (req, res) => {
    const data = req.body;

    if (!process.env.BOT_TOKEN) {
        return res.status(500).json({ error: "Bot token is not configured." });
    }

    if (!verifyTelegram(data, process.env.BOT_TOKEN)) {
        return res.status(403).json({ error: "Invalid Telegram data" });
    }

    const { id, first_name, username } = data;

    const [rows] = await db.query(
        "SELECT * FROM users WHERE telegram_id = ?",
        [id]
    );

    let user;

    if (rows.length === 0) {
        const [result] = await db.query(
            "INSERT INTO users (telegram_id, first_name, username) VALUES (?, ?, ?)",
            [id, first_name, username]
        );

        user = { id: result.insertId };
    } else {
        user = rows[0];
    }

    res.json(user);
};

exports.vendorLogin = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required." });
    }

    // Demo: In real app, hash password and check against DB
    if (email === "vendor@example.com" && password === "password") {
        res.json({ id: 1, email, name: "Demo Vendor" });
    } else {
        res.status(401).json({ error: "Invalid credentials." });
    }
};

exports.vendorRegister = async (req, res) => {
    const { vendorName, email, phone, website, category, description } = req.body;

    if (!vendorName || !email) {
        return res.status(400).json({ error: "Vendor name and email are required." });
    }

    // Demo: In real app, insert into vendors table
    res.json({ id: 1, vendorName, email, message: "Vendor registered successfully." });
};