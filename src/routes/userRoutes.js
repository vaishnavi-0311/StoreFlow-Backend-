const express = require("express");
const router = express.Router();

const { createSubAdmin, getAllUsers, getUserById, createStaff, updateUser, updateUserStatus } = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

// create sub-admin route
router.post("/sub-admin", protect, authorize("SUPER_ADMIN"),createSubAdmin
);

// get all users

router.get("/", protect, authorize("SUPER_ADMIN"), getAllUsers);

// get Single User

router.get("/:id", protect,authorize("SUPER_ADMIN"), getUserById);

// create staff

router.post( "/staff",protect, authorize("SUPER_ADMIN","SUB_ADMIN"),createStaff);

// update user

router.put("/:id",protect,authorize("SUPER_ADMIN"),updateUser);

// update user status

router.patch("/:id/status",protect,authorize("SUPER_ADMIN"),updateUserStatus);


module.exports = router;