import axios from "axios";
import { useEffect, useState } from "react";
const Home = () => {
    const [pets, setPets] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchPets = async () => {
    try {
      const response = await axios.get(
        
          "https://pet-care-backend-4llj.onrender.com/api/pets"
      );

      setPets(response.data.slice(0, 3));
    } catch (error) {
      console.error("Failed to load featured pets:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchPets();
}, []);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            🐾 EVERY PET DESERVES LOVE
          </span>

          <h1>
            Find Your Perfect
            <span> Companion</span>
          </h1>

          <p>
            Every pet deserves a loving home. Discover your
            new best friend and give them the forever home
            they've been waiting for.
          </p>

          <div className="hero-buttons">
            <a href="/pets" className="hero-primary-btn">
              Explore Pets →
            </a>

            <a href="/add-pet" className="hero-secondary-btn">
              Help a Pet
            </a>
          </div>

          <div className="hero-note">
            ❤️ Adopt love. Change a life.
          </div>
        </div>

        <div className="hero-visual">
    <img
        src="/petcare-hero.png"
        alt="Golden retriever puppy and kitten"
        className="hero-pet-image"
    />

    <div className="hero-floating-card">
        <span>🐾</span>
        <div>
        <strong>Find a friend</strong>
        <small>Give love, get love</small>
        </div>
    </div>
    </div>
            </section>

      {/* Featured Pets Section */}
      <section className="featured-pets-section">
        <div className="featured-pets-header">
          <span className="section-tag">MEET YOUR NEW BEST FRIEND</span>
          <h2>Pets Looking for a Home</h2>
          <p>
            These lovely companions are waiting for someone
            like you to give them a forever home.
          </p>
        </div>

        {loading ? (
          <p className="featured-message">Loading pets...</p>
        ) : pets.length === 0 ? (
          <p className="featured-message">
            No pets available right now.
          </p>
        ) : (
          <div className="featured-pets-grid">
            {pets.map((pet) => {
              const imageUrl = pet.image?.startsWith("/uploads/")
            ? `https://pet-care-backend-4llj.onrender.com${pet.image}`
            : pet.image;

              return (
                <div className="featured-pet-card" key={pet._id}>
                  <div className="featured-pet-image">
                    {pet.image ? (
                      <img src={imageUrl} alt={pet.name} />
                    ) : (
                      <div className="featured-pet-placeholder">
                        🐾
                      </div>
                    )}
                  </div>

                  <div className="featured-pet-info">
                    <h3>{pet.name}</h3>
                    <p>{pet.breed} • {pet.age} years</p>

                    <span className="featured-pet-status">
                      {pet.adoptionStatus}
                    </span>

                    <button
                      onClick={() => {
                        window.location.href = `/pets/${pet._id}`;
                      }}
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="featured-view-all">
          <a href="/pets">View All Pets →</a>
        </div>
      </section>

{/* How Adoption Works */}
<section className="how-adoption-section">
  <div className="how-adoption-header">
    <span>HOW IT WORKS</span>
    <h2>Adoption Made Simple</h2>
    <p>
      Bringing your new best friend home is easier than you think.
    </p>
  </div>

  <div className="adoption-steps">
    <div className="adoption-step">
      <div className="step-icon">🐾</div>
      <span className="step-number">STEP 01</span>
      <h3>Find Your Friend</h3>
      <p>
        Browse our adorable pets and find the perfect
        companion for your family.
      </p>
    </div>

    <div className="adoption-step">
      <div className="step-icon">📝</div>
      <span className="step-number">STEP 02</span>
      <h3>Apply for Adoption</h3>
      <p>
        Fill out the adoption application and tell us
        why you'd love to welcome this pet home.
      </p>
    </div>

    <div className="adoption-step">
      <div className="step-icon">❤️</div>
      <span className="step-number">STEP 03</span>
      <h3>Welcome Them Home</h3>
      <p>
        Once your application is approved, get ready
        to welcome your new best friend!
      </p>
    </div>
  </div>
</section>

{/* Why Choose PetCare */}
<section className="why-petcare-section">
  <div className="why-petcare-content">
    <span className="section-tag">WHY PETCARE?</span>

    <h2>
      More Than Adoption,
      <span> It's About Love.</span>
    </h2>

    <p>
      We believe every animal deserves a safe, caring,
      and loving forever home. Our goal is to make
      pet adoption simple and meaningful.
    </p>

    <div className="why-petcare-features">
      <div className="why-feature">
        <span>❤️</span>
        <div>
          <h3>Love Comes First</h3>
          <p>Every pet deserves kindness and care.</p>
        </div>
      </div>

      <div className="why-feature">
        <span>🏡</span>
        <div>
          <h3>Forever Homes</h3>
          <p>Helping pets find families to call their own.</p>
        </div>
      </div>

      <div className="why-feature">
        <span>🐾</span>
        <div>
          <h3>Easy Adoption</h3>
          <p>A simple process to meet your new companion.</p>
        </div>
      </div>

      <div className="why-feature">
        <span>🤝</span>
        <div>
          <h3>Responsible Care</h3>
          <p>Encouraging thoughtful and responsible adoption.</p>
        </div>
      </div>
    </div>

    <a href="/pets" className="why-petcare-button">
      Find Your Companion →
    </a>
  </div>

  <div className="why-petcare-visual">
    <div className="why-petcare-circle">
      <span>🐶</span>
      <span>🐱</span>
      <span>❤️</span>
    </div>
    <p>Every paw deserves a loving home.</p>
  </div>
</section>

{/* Final Call to Action */}
<section className="final-cta-section">
  <div className="final-cta-content">
    <span>YOUR NEW BEST FRIEND IS WAITING</span>
    <h2>Ready to Make a Difference?</h2>
    <p>
      Open your heart and home to a pet who needs your love.
      Your forever friendship could start today.
    </p>

    <a href="/pets" className="final-cta-button">
      Explore Available Pets →
    </a>
  </div>
</section>

{/* Footer */}
<footer className="footer">
  <div className="footer-content">
    <div className="footer-brand">
      <h2>🐾 PetCare</h2>
      <p>
        Connecting loving families with pets waiting
        for their forever homes.
      </p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>
      <a href="/">Home</a>
      <a href="/pets">Adopt a Pet</a>
      <a href="/add-pet">Add a Pet</a>
      <a href="/services">Our Services</a>
    </div>

    <div className="footer-links">
  <h3>Get in Touch</h3>

  <p>Have questions about adoption?</p>

  <a href="mailto:YOUR_EMAIL@gmail.com">
    <span>✉️</span> Email Us
  </a>

  <p className="footer-contact-note">
    We'd love to hear from you!
  </p>
</div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 PetCare. Made with ❤️ for every paw.</p>
  </div>
</footer>

    </div>
  );
};

export default Home;
