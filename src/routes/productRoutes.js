const express = require("express");

const router = express.Router();

const {createProduct,getAllProducts,getProductById, updateProduct, updateProductStock } = require("../controllers/productController");

const protect =require("../middleware/authMiddleware");

const authorize =require("../middleware/roleMiddleware");

// create product
router.post("/",protect,authorize("SUPER_ADMIN","SUB_ADMIN"),createProduct);

//get all product
router.get("/",protect,authorize("SUPER_ADMIN","SUB_ADMIN"), getAllProducts);

//get single product

router.get("/:id", protect, authorize("SUPER_ADMIN", "SUB_ADMIN" ),getProductById);

// update product

router.put("/:id",protect, authorize("SUPER_ADMIN","SUB_ADMIN"),updateProduct);

// update product stock

router.patch("/:id/stock",protect,authorize("SUPER_ADMIN","SUB_ADMIN"),updateProductStock);


module.exports = router;