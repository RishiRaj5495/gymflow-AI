// TODO: Define authentication routes.
const express = require("express");

const router = express.Router();

const {
    registerOwner,
    loginOwner
} = require("../controllers/authController");

const authenticate = require("../middleware/authMiddleware");

// Register gym and owner
router.post("/register", registerOwner);

// Owner login
router.post("/login", loginOwner);

// Protected test route
router.get("/me", authenticate, (req, res) => {

    res.status(200).json({
        success: true,
        message: "Authenticated successfully",
        user: req.user
    });

});

module.exports = router;