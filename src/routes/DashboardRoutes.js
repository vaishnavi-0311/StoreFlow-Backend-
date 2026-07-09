const express = require("express");

const router = express.Router();

const {getDashboardStats,getLowStockProducts, getRecentSales, getTopProducts,getMonthlySales, getMonthlyRevenue } = require("../controllers/dashboardController");

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

router.get("/stats",protect, authorize("SUPER_ADMIN","SUB_ADMIN" ),getDashboardStats);

router.get("/low-stock",protect, authorize("SUPER_ADMIN","SUB_ADMIN" ),getLowStockProducts);

router.get("/recent-sales",protect, authorize("SUPER_ADMIN","SUB_ADMIN" ),getRecentSales);

router.get("/top-products",protect, authorize("SUPER_ADMIN","SUB_ADMIN" ),getTopProducts);

router.get("/monthly-sales",protect, authorize("SUPER_ADMIN","SUB_ADMIN" ),getMonthlySales);

router.get("/monthly-revenue",protect, authorize("SUPER_ADMIN","SUB_ADMIN" ),getMonthlyRevenue);


module.exports = router;