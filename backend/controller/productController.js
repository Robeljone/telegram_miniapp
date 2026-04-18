const db = require("../config/db");

exports.createProduct = async (req, res) => {
    const { user_id, title, description, price, category } = req.body;

    await db.query(
        "INSERT INTO products (user_id, title, description, price, category) VALUES (?, ?, ?, ?, ?)",
        [user_id, title, description, price, category || "general"]
    );

    res.json({ success: true });
};

exports.getProducts = async (req, res) => {
    const [products] = await db.query("SELECT * FROM products");
    res.json(products);
};

exports.getPublicProducts = async (req, res) => {
    const [products] = await db.query("SELECT id, title, description, price, created_at FROM products ORDER BY created_at DESC");
    res.json(products);
};