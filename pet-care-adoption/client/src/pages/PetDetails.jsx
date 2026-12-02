import axios from "axios";
import { useEffect, useState } from "react";

const PetDetails = ({ petId }) => {
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const response = await axios.get(
          `https://pet-care-backend-4llj.onrender.com/api/pets/${petId}`
        );

        setPet(response.data);
      } catch (error) {
        console.error(error);
        setError("Failed to load pet details.");
      } finally {
        setLoading(false);
      }
    };

    fetchPet();
  }, [petId]);

  if (loading) {
    return <h2 className="message">Loading pet details...</h2>;
  }

  if (error) {
    return <h2 className="message">{error}</h2>;
  }

  if (!pet) {
    return <h2 className="message">Pet not found.</h2>;
  }

  const imageUrl = pet.image?.startsWith("/uploads/")
    ? `https://pet-care-backend-4llj.onrender.com${pet.image}`
    : pet.image;

  return (
    <div className="pet-details-page">

      <div className="pet-details-container">

        <div className="pet-details-image">
          {pet.image ? (
            <img
              src={imageUrl}
              alt={pet.name}
            />
          ) : (
            <div className="pet-placeholder">
              🐾
            </div>
          )}
        </div>

        <div className="pet-details-info">

          <h1>{pet.name}</h1>

          <p className="pet-details-breed">
            {pet.breed}
          </p>

          <div className="pet-details-grid">

            <div>
              <strong>Species</strong>
              <p>{pet.species}</p>
            </div>

            <div>
              <strong>Age</strong>
              <p>{pet.age} years</p>
            </div>

            <div>
              <strong>Gender</strong>
              <p>{pet.gender}</p>
            </div>

            <div>
              <strong>Location</strong>
              <p>{pet.location}</p>
            </div>

            <div>
              <strong>Vaccinated</strong>
              <p>{pet.vaccinated ? "Yes ✓" : "No"}</p>
            </div>

            <div>
              <strong>Status</strong>
              <p>{pet.adoptionStatus}</p>
            </div>

          </div>

          <div className="pet-description">

            <h2>About {pet.name}</h2>

            <p>{pet.description}</p>

          </div>

          <button
  className="adopt-button"
  onClick={() => {
    window.location.href = `/adopt/${pet._id}`;
  }}
>
  Adopt {pet.name} 🐾
</button>


        </div>

      </div>

    </div>
  );
};

export default PetDetails;