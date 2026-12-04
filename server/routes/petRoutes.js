
const express = require("express");
const multer = require("multer");

const router = express.Router();

// Import Cloudinary storage
const { storage } = require("../config/cloudinary");

// Configure Multer
const upload = multer({
  storage: storage
});

const {
  getPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
} = require("../controllers/petController");

// Get all pets
router.get("/", getPets);

// Get one pet
router.get("/:id", getPetById);

// Create pet with Cloudinary image
router.post("/", upload.single("image"), createPet);

// Update pet
router.put("/:id", updatePet);

// Delete pet
router.delete("/:id", deletePet);

module.exports = router;
