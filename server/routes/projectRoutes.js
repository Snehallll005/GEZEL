const express = require("express");

const { protect } = require("../middleware/authMiddleware");

const {
  createProject,
  getAllProjects,
} = require("../controllers/projectController");

const router = express.Router();

router.get("/", getAllProjects);
router.post("/", protect, createProject);

module.exports = router;