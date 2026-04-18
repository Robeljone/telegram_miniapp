const db = require("../config/db");

exports.createOrder = async (req, res) => {
    const { cart, shipping, payment } = req.body;

    if (!cart || !Array.isArray(cart) || cart.length === 0 || !shipping || !payment) {
        return res.status(400).json({ error: "Missing order details." });
    }

    // Demo: In real app, integrate with Chapa/TeleBirr API
    console.log('Processing payment with', payment.method, 'for phone', payment.phone, 'cart:', cart);

    // For now, just return success
    res.json({ success: true, orderId: Date.now() });
};