const express = require("express");
const router = express.Router();
const {
    createProduct,
    getProducts,
    getPublicProducts
} = require("../controller/productController");

router.post("/", createProduct);
router.get("/", getProducts);
router.get("/public", getPublicProducts);

module.exports = router;