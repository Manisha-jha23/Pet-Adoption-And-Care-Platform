    const Pet = require("../models/Pet");

    // Get all pets
    const getPets = async (req, res) => {
    try {
        const pets = await Pet.find();

        res.status(200).json(pets);
    } catch (error) {
        res.status(500).json({
        message: "Failed to fetch pets",
        error: error.message,
        });
    }
    };

    // Get one pet
    const getPetById = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);

        if (!pet) {
        return res.status(404).json({
            message: "Pet not found",
        });
        }

        res.status(200).json(pet);
    } catch (error) {
        res.status(500).json({
        message: "Failed to fetch pet",
        error: error.message,
        });
    }
    };

    // Create a pet
        const createPet = async (req, res) => {
    try {
        const petData = {
        ...req.body,
        };

        // If an image was uploaded
       // If an image was uploaded to Cloudinary
        if (req.file) {
            petData.image = req.file.path;
        }

        const pet = await Pet.create(petData);

        res.status(201).json(pet);
    } catch (error) {
        res.status(400).json({
        message: "Failed to create pet",
        error: error.message,
        });
    }
    };

    // Update a pet
    const updatePet = async (req, res) => {
    try {
        const pet = await Pet.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true,
        }
        );

        if (!pet) {
        return res.status(404).json({
            message: "Pet not found",
        });
        }

        res.status(200).json(pet);
    } catch (error) {
        res.status(400).json({
        message: "Failed to update pet",
        error: error.message,
        });
    }
    };

    // Delete a pet
    const deletePet = async (req, res) => {
    try {
        const pet = await Pet.findByIdAndDelete(req.params.id);

        if (!pet) {
        return res.status(404).json({
            message: "Pet not found",
        });
        }

        res.status(200).json({
        message: "Pet deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
        message: "Failed to delete pet",
        error: error.message,
        });
    }
    };

    module.exports = {
    getPets,
    getPetById,
    createPet,
    updatePet,
    deletePet,
    };