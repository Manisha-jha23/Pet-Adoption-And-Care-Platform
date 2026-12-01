const Services = () => {
  const services = [
    {
      icon: "🐾",
      title: "Pet Adoption",
      description:
        "Find loving pets looking for a forever home and give them the care and love they deserve.",
    },
    {
      icon: "🏥",
      title: "Pet Healthcare",
      description:
        "Learn about basic pet healthcare, vaccinations, regular checkups, and keeping your pet healthy.",
    },
    {
      icon: "🍖",
      title: "Pet Nutrition",
      description:
        "Discover helpful information about balanced diets and proper nutrition for your furry companions.",
    },
    {
      icon: "🛁",
      title: "Pet Grooming",
      description:
        "Keep your pets clean, comfortable, and happy with regular grooming and hygiene care.",
    },
    {
      icon: "🏠",
      title: "Pet Care",
      description:
        "Get useful tips for responsible pet ownership and creating a safe and comfortable home.",
    },
    {
      icon: "❤️",
      title: "Rescue & Support",
      description:
        "Support animals in need and help create a safer and more caring environment for pets.",
    },
  ];

  return (
    <div className="services-page">
      <div className="services-container">
        <div className="services-header">
          <h1>Our Services</h1>

          <p>
            Everything you need to give your pet a happy,
            healthy, and loving life.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon">
                {service.icon}
              </div>

              <h2>{service.title}</h2>

              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;