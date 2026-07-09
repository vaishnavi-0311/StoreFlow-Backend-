const express = require("express");

const router = express.Router();

const {createCategory, getAllCategories, getCategoryById,updateCategory } = require("../controllers/categoryController");

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// create category
router.post("/", protect,authorize("SUPER_ADMIN", "SUB_ADMIN"),createCategory);

// getAllCategories

router.get( "/",protect,authorize("SUPER_ADMIN", "SUB_ADMIN"),getAllCategories);

// getCategoryById

router.get("/:id",protect,authorize("SUPER_ADMIN", "SUB_ADMIN"),getCategoryById);

// updateCategory

router.put("/:id",protect,authorize("SUPER_ADMIN", "SUB_ADMIN"),updateCategory);


module.exports = router;