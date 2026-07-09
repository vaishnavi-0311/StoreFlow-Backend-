const express = require("express");

const router = express.Router();

const { createSupplier, getAllSuppliers, getSupplierById,updateSupplier } = require("../controllers/supplierController");

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

router.post("/",protect,authorize("SUPER_ADMIN", "SUB_ADMIN"),createSupplier);


router.get("/",protect,authorize("SUPER_ADMIN","SUB_ADMIN"),getAllSuppliers);

router.get("/:id",protect,authorize("SUPER_ADMIN","SUB_ADMIN"),getSupplierById);

router.put("/:id",protect,authorize("SUPER_ADMIN","SUB_ADMIN"),updateSupplier);




module.exports = router;