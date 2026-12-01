
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const protectUser = require("../middleware/userAuthMiddleware");

const {
  createAdoption,
  getAdoptions,
  getMyAdoptions,
  updateAdoptionStatus,
} = require("../controllers/adoptionController");

// Submit adoption application
router.post("/", protectUser, createAdoption);

// Get applications belonging to logged-in user
router.get("/my-applications", protectUser, getMyAdoptions);

// Admin routes
router.get("/", protect, getAdoptions);
router.put("/:id/status", protect, updateAdoptionStatus);

module.exports = router;
