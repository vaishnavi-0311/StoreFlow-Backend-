const express = require("express");

const router = express.Router();

const { createPurchase, getAllPurchases, getPurchaseById } = require("../controllers/purchaseController");

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

router.post("/", protect, authorize("SUPER_ADMIN","SUB_ADMIN"), createPurchase);

router.get("/",protect, authorize("SUPER_ADMIN","SUB_ADMIN"),getAllPurchases);

router.get("/:id", protect, authorize("SUPER_ADMIN","SUB_ADMIN"),getPurchaseById);



module.exports = router;