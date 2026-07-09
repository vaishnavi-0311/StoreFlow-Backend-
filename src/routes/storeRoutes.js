const express = require("express");

const router = express.Router();


const {
    createStore , getAllStores, getStoreById,updateStore, updateStatus} = require("../controllers/storeController");

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");


// Create Store
router.post( "/", protect, authorize("SUPER_ADMIN"),
    createStore,
);

// READ STORE
router.get("/", protect, authorize("SUPER_ADMIN"),
    getAllStores,
);

// Get single store
router.get("/:id", protect, getStoreById)

// Update Store

router.put("/:id",protect,authorize("SUPER_ADMIN"),updateStore);

//Update status store

router.patch("/:id/status", protect,authorize("SUPER_ADMIN"),updateStatus);



module.exports = router;