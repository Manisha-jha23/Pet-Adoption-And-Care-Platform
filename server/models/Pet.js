const mongoose = require("mongoose");

const petSchema = new mongoose.Schema(
    {
    name: {
        type: String,
        required: true,
    },

    species: {
        type: String,
        required: true,
    },

    breed: {
        type: String,
        required: true,
    },

    age: {
        type: Number,
        required: true,
    },

    gender: {
        type: String,
        enum: ["Male", "Female"],
        required: true,
    },

    location: {
        type: String,
        required: true,
    },

    description: {
        type: String,
        required: true,
    },

    image: {
        type: String,
        default: "",
    },

    vaccinated: {
        type: Boolean,
        default: false,
    },

    adoptionStatus: {
        type: String,
        enum: ["Available", "Pending", "Adopted"],
        default: "Available",
    },
    },
    {
    timestamps: true,
    }
);

module.exports = mongoose.model("Pet", petSchema);