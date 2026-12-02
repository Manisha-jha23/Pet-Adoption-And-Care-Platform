
import axios from "axios";
import { useEffect, useState } from "react";

const AdoptPet = () => {
  const petId = window.location.pathname.split("/")[2];

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("userToken");

  const [pet, setPet] = useState(null);
  const [loadingPet, setLoadingPet] = useState(true);

  const [formData, setFormData] = useState({
    applicantName: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    reason: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const response = await axios.get(
          `https://pet-care-backend-4llj.onrender.com/api/pets/${petId}`
        );

        setPet(response.data);
      } catch (error) {
        console.error(error);
        setMessage("Failed to load pet information.");
      } finally {
        setLoadingPet(false);
      }
    };

    fetchPet();
  }, [petId]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token || !user) {
      window.location.href = "/login";
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post(
        "https://pet-care-backend-4llj.onrender.com/api/adoptions",
        {
          pet: petId,
          ...formData,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data);

      setMessage(
        "Adoption application submitted successfully! 🐾"
      );

      setFormData({
        applicantName: user.name,
        email: user.email,
        phone: "",
        address: "",
        reason: "",
      });
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data?.message ||
          "Failed to submit adoption application."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loadingPet) {
    return (
      <h2 className="message">
        Loading pet information...
      </h2>
    );
  }

  if (!pet) {
    return (
      <h2 className="message">
        Pet not found.
      </h2>
    );
  }

  if (pet.adoptionStatus === "Adopted") {
    return (
      <div className="adopt-page">
        <div className="adopt-container">
          <h1>{pet.name} Has Been Adopted ❤️</h1>

          <p className="form-subtitle">
            Thank you for your interest in giving {pet.name} a
            loving home.
          </p>

          <p className="form-message">
            This pet has already found a forever home. 🐾
          </p>

          <button
            className="add-pet-button"
            onClick={() => {
              window.location.href = "/pets";
            }}
          >
            View Other Pets
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="adopt-page">
      <div className="adopt-container">
        <h1>Adoption Application 🐾</h1>

        <p className="form-subtitle">
          Give {pet.name} a loving forever home.
        </p>

        {!user || !token ? (
          <div>
            <p>Please login to apply for adoption.</p>
            <button
              className="add-pet-button"
              onClick={() => {
                window.location.href = "/login";
              }}
            >
              Login to Continue
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="applicantName"
                value={formData.applicantName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your address"
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label>
                Why do you want to adopt this pet?
              </label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Tell us why you want to adopt..."
                rows="5"
                required
              />
            </div>

            <button
              type="submit"
              className="add-pet-button"
              disabled={loading}
            >
              {loading
                ? "Submitting..."
                : "Submit Adoption Application"}
            </button>
          </form>
        )}

        {message && (
          <p className="form-message">{message}</p>
        )}
      </div>
    </div>
  );
};

export default AdoptPet;
