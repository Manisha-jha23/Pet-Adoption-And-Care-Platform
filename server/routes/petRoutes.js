const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const router = express.Router();


// Create uploads folder automatically
const uploadDir = path.join(__dirname, "..", "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}


// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + file.originalname;

    cb(null, uniqueName);
  }
});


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

// Create pet with image
router.post("/", upload.single("image"), createPet);

// Update pet
router.put("/:id", updatePet);

// Delete pet
router.delete("/:id", deletePet);


module.exports = router;