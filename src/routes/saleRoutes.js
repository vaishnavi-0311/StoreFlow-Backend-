const express = require("express");

const router = express.Router();

const {createSale, getAllSales, getSaleById } = require("../controllers/saleController");

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

router.post("/", protect, authorize("SUPER_ADMIN", "SUB_ADMIN", "STAFF" ), createSale);

router.get("/", protect, authorize("SUPER_ADMIN", "SUB_ADMIN", "STAFF"),getAllSales);

router.get("/:id", protect, authorize("SUPER_ADMIN", "SUB_ADMIN", "STAFF"),getSaleById);

module.exports = router;