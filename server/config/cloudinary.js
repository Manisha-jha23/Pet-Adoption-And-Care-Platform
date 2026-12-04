
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

require("dotenv").config();
console.log("Cloudinary configuration check:", {
  cloudNameLoaded: !!process.env.CLOUDINARY_CLOUD_NAME,
  apiKeyLoaded: !!process.env.CLOUDINARY_API_KEY,
  apiSecretLoaded: !!process.env.CLOUDINARY_API_SECRET
});
// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Configure Multer to store images in Cloudinary
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "petcare",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
  },
});

module.exports = { cloudinary, storage };
