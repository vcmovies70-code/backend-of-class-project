const express = require('express');
const router = express.Router();
const { createProduct } = require('../controller/productController');
const { protect } = require("../middleWare/authmiddleware");

//Route to create a new product
router.post("/create",protect, createProduct);

module.exports = router;

