const express = require("express");

const router = express.Router();


const {adjustStock, getAllInventoryLogs, getProductInventoryHistory} = require("../controllers/inventoryController");

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

router.post("/adjust",protect,authorize("SUPER_ADMIN","SUB_ADMIN"),adjustStock);

router.get("/logs",protect,authorize( "SUPER_ADMIN","SUB_ADMIN"),getAllInventoryLogs);

router.get("/product/:productId",protect,authorize("SUPER_ADMIN","SUB_ADMIN"),getProductInventoryHistory);



module.exports = router;