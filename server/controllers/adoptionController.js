
const Adoption = require("../models/Adoption");
const Pet = require("../models/Pet");

// Create adoption application
const createAdoption = async (req, res) => {
  try {
    const pet = await Pet.findById(req.body.pet);

    if (!pet) {
      return res.status(404).json({
        message: "Pet not found",
      });
    }

    if (pet.adoptionStatus === "Adopted") {
      return res.status(400).json({
        message: "This pet has already been adopted.",
      });
    }

    const adoption = await Adoption.create({
      ...req.body,
      user: req.user?.id || undefined,
    });

    res.status(201).json({
      message: "Adoption application submitted successfully",
      adoption,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to submit adoption application",
      error: error.message,
    });
  }
};

// Get all adoption applications (Admin)
const getAdoptions = async (req, res) => {
  try {
    const adoptions = await Adoption.find()
      .populate("pet")
      .sort({ createdAt: -1 });

    res.status(200).json(adoptions);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch adoption applications",
      error: error.message,
    });
  }
};

// Get applications belonging to logged-in user
const getMyAdoptions = async (req, res) => {
  try {
    const adoptions = await Adoption.find({
      user: req.user.id,
    })
      .populate("pet")
      .sort({ createdAt: -1 });

    res.status(200).json(adoptions);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch your applications",
      error: error.message,
    });
  }
};

// Update adoption status (Admin)
const updateAdoptionStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid adoption status",
      });
    }

    const adoption = await Adoption.findById(req.params.id);

    if (!adoption) {
      return res.status(404).json({
        message: "Adoption application not found",
      });
    }

    adoption.status = status;
    await adoption.save();

    if (status === "Approved") {
      await Pet.findByIdAndUpdate(adoption.pet, {
        adoptionStatus: "Adopted",
      });
    }

    res.status(200).json({
      message: `Adoption application ${status.toLowerCase()} successfully`,
      adoption,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update adoption status",
      error: error.message,
    });
  }
};

module.exports = {
  createAdoption,
  getAdoptions,
  getMyAdoptions,
  updateAdoptionStatus,
};
