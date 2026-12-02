    import axios from "axios";
import { useEffect, useState } from "react";
import PetCard from "../components/PetCard";

    const Pets = () => {
    const [pets, setPets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPets = async () => {
        try {
            const response = await axios.get(
            "https://pet-care-backend-4llj.onrender.com/api/pets"
            );

            setPets(response.data);
        } catch (error) {
            console.error(error);
            setError("Failed to load pets");
        } finally {
            setLoading(false);
        }
        };

        fetchPets();
    }, []);

    if (loading) {
        return <h2 className="message">Loading pets...</h2>;
    }

    if (error) {
        return <h2 className="message">{error}</h2>;
    }

    return (
        <div className="pets-page">
        <div className="pets-header">
            <h1>Find Your Perfect Companion 🐾</h1>

            <p>
            Give a loving pet a forever home.
            </p>
        </div>

        <div className="pets-grid">
            {pets.length === 0 ? (
            <p>No pets available right now.</p>
            ) : (
            pets.map((pet) => (
                <PetCard
                key={pet._id}
                pet={pet}
                />
            ))
            )}
        </div>
        </div>
    );
    };

    export default Pets;