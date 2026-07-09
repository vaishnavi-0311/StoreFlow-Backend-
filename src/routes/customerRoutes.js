const express = require("express");

const router = express.Router();

const {createCustomer, getAllCustomers, getCustomerById, updateCustomer } = require("../controllers/customerController");

const protect =require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");


router.post("/", protect, authorize("SUPER_ADMIN", "SUB_ADMIN", "STAFF"),createCustomer);


router.get("/", protect, authorize("SUPER_ADMIN", "SUB_ADMIN","STAFF"), getAllCustomers);


router.get("/:id", protect, authorize("SUPER_ADMIN", "SUB_ADMIN", "STAFF" ), getCustomerById);


router.put("/:id", protect, authorize("SUPER_ADMIN","SUB_ADMIN","STAFF"),updateCustomer);



module.exports = router;