    import axios from "axios";
import { useState } from "react";

    const AddPet = () => {
    const [formData, setFormData] = useState({
        name: "",
        species: "Dog",
        breed: "",
        age: "",
        gender: "Male",
        location: "",
        description: "",
        vaccinated: false,
    });

    const [image, setImage] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Handle text inputs
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value,
        });
    };

    // Handle image
    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Submit button clicked");
            console.log("Form data:", formData);
            console.log("Selected image:", image);
        if (!image) {
        setMessage("Please select a pet image.");
        return;
        }

        try {
        setLoading(true);
        setMessage("");

        const data = new FormData();

        data.append("name", formData.name);
        data.append("species", formData.species);
        data.append("breed", formData.breed);
        data.append("age", formData.age);
        data.append("gender", formData.gender);
        data.append("location", formData.location);
        data.append("description", formData.description);
        data.append("vaccinated", formData.vaccinated);
        data.append("image", image);
        console.log("Sending POST request to backend...");
        
        const response = await axios.post(
            "https://pet-care-backend-4llj.onrender.com/api/pets",
            data
        );

        console.log(response.data);

        setMessage("Pet added successfully! 🐾");

        // Clear form
        setFormData({
            name: "",
            species: "Dog",
            breed: "",
            age: "",
            gender: "Male",
            location: "",
            description: "",
            vaccinated: false,
        });

        setImage(null);

        document.getElementById("pet-image").value = "";
        } catch (error) {
        console.error(error);

        setMessage(
            error.response?.data?.message ||
            "Failed to add pet."
        );
        } finally {
        setLoading(false);
        }
    };

    return (
        <div className="add-pet-page">
        <div className="add-pet-container">
            <h1>Add New Pet 🐾</h1>

            <p className="form-subtitle">
            Help a pet find a loving forever home.
            </p>

            <form onSubmit={handleSubmit}>

            {/* Pet Name */}
            <div className="form-group">
                <label>Pet Name</label>

                <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter pet name"
                required
                />
            </div>

            {/* Species */}
            <div className="form-group">
                <label>Species</label>

                <select
                name="species"
                value={formData.species}
                onChange={handleChange}
                >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Rabbit">Rabbit</option>
                <option value="Bird">Bird</option>
                <option value="Other">Other</option>
                </select>
            </div>

            {/* Breed */}
            <div className="form-group">
                <label>Breed</label>

                <input
                type="text"
                name="breed"
                value={formData.breed}
                onChange={handleChange}
                placeholder="Enter breed"
                required
                />
            </div>

            {/* Age */}
            <div className="form-group">
                <label>Age</label>

                <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter age"
                min="0"
                required
                />
            </div>

            {/* Gender */}
            <div className="form-group">
                <label>Gender</label>

                <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                </select>
            </div>

            {/* Location */}
            <div className="form-group">
                <label>Location</label>

                <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="City"
                required
                />
            </div>

            {/* Description */}
            <div className="form-group">
                <label>Description</label>

                <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Tell us about this pet..."
                rows="5"
                required
                />
            </div>

            {/* Vaccinated */}
            <div className="checkbox-group">
                <input
                type="checkbox"
                name="vaccinated"
                checked={formData.vaccinated}
                onChange={handleChange}
                />

                <label>Vaccinated</label>
            </div>

            {/* Image */}
            <div className="form-group">
                <label>Pet Image</label>

                <input
                id="pet-image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                required
                />
            </div>

            {/* Submit */}
            <button
                type="submit"
                className="add-pet-button"
                disabled={loading}
            >
                {loading ? "Adding Pet..." : "Add Pet"}
            </button>

            </form>

            {message && (
            <p className="form-message">
                {message}
            </p>
            )}
        </div>
        </div>
    );
    };

    export default AddPet;