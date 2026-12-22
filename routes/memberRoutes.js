// TODO: Define member routes.


const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authMiddleware");

const {
    registerMember
} = require("../controllers/memberController");

router.post("/", authenticate, registerMember);

module.exports = router;