const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const { getProjectMatch } = require("../controllers/matchingController");

const router = express.Router();

// GET MATCH SCORE FOR A PROJECT
router.get("/:projectId", protect, getProjectMatch);

module.exports = router;