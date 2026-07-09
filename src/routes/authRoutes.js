const express = require("express");

const router = express.Router();

const {
    register,login,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");


// Register API
router.post("/register", register);

// Login API

router.post("/login", login);

router.get("/profile",protect, (req, res) => {
        res.status(200).json({
            success: true,
            user: req.user
        });
    }
);


router.get("/admin",protect, authorize("SUPER_ADMIN"), (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome Super Admin"
        });
    }
);

module.exports = router;