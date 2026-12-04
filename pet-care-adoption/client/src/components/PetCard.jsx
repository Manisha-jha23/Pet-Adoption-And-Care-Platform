const PetCard = ({ pet }) => {

  const imageUrl = pet.image?.startsWith("/uploads/")
    ? "https://pet-care-backend-4llj.onrender.com${pet.image}"
    : pet.image;

  return (
    <div className="pet-card">

      <div className="pet-image">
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

      <div className="pet-info">

        <h2>{pet.name}</h2>

        <p>
          {pet.breed} • {pet.age} years
        </p>

        <p>{pet.location}</p>

        <span className="status">
          {pet.adoptionStatus}
        </span>

        <button
        onClick={() => {
            window.location.href = `/pets/${pet._id}`;
        }}
        >
        View Details
        </button>

        </div>

    </div>
    );
};

export default PetCard;