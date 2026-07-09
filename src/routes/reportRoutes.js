const express = require("express");

const router = express.Router();

const {getSalesSummary, 
    getBestCustomers,
     getTopSuppliers,
     getSalesReport,
    exportSalesPDF,
    exportSalesExcel } = require("../controllers/reportController");

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

router.get("/sales-summary",protect, authorize("SUPER_ADMIN", "SUB_ADMIN"),getSalesSummary);

router.get("/best-customers",protect, authorize("SUPER_ADMIN", "SUB_ADMIN"),getBestCustomers);

router.get("/top-suppliers",protect, authorize("SUPER_ADMIN", "SUB_ADMIN"),getTopSuppliers);

router.get("/sales",protect, authorize("SUPER_ADMIN", "SUB_ADMIN"),getSalesReport);


router.get(
    "/export/pdf",
    protect,
    authorize("SUPER_ADMIN", "SUB_ADMIN"),
    exportSalesPDF
);

router.get(
    "/export/excel",
    protect,
    authorize("SUPER_ADMIN", "SUB_ADMIN"),
    exportSalesExcel
);
module.exports = router;