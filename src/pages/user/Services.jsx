
import { Link } from "react-router-dom";
import "../../styles/Services.css";
function Services() {
  const services = [
    {
      icon: "🏗️",
      title: "Building Construction",
      description:
        "Complete residential and commercial building construction with quality materials and professional workmanship.",
      features: ["Residential Buildings", "Commercial Buildings", "Renovation Work"],
    },
    {
      icon: "🛣️",
      title: "Road Construction",
      description:
        "Reliable road construction services for residential societies, commercial areas and public projects.",
      features: ["CC Road Construction", "Road Repair", "Concrete Work"],
    },
    {
      icon: "⚙️",
      title: "Fabrication Work",
      description:
        "All types of steel fabrication and customized metal structure solutions.",
      features: ["Gate & Grills", "Steel Structures", "Sheds & Railings"],
    },
    {
      icon: "⚡",
      title: "Electrical Work",
      description:
        "Electrical installation and maintenance solutions for residential and commercial buildings.",
      features: ["House Wiring", "Electrical Installation", "Maintenance"],
    },
    {
      icon: "🔧",
      title: "Plumbing Work",
      description:
        "Professional plumbing services for new construction and existing buildings.",
      features: ["Water Pipeline", "Bathroom Fittings", "Repair Work"],
    },
    {
      icon: "🛗",
      title: "Lift Services",
      description:
        "Lift installation, maintenance and repair solutions for buildings.",
      features: ["Lift Installation", "Lift Maintenance", "Repair Services"],
    },
  ];

  return (
    <div className="services-page">

      <section className="services-hero">
        <span>OUR PROFESSIONAL SERVICES</span>
        <h1>Complete Construction & Engineering Solutions</h1>
        <p>
          From building construction to fabrication and electrical work,
          RK Fabrication provides reliable services under one roof.
        </p>
        <Link to="/contact" className="services-hero-btn">
          Request a Service →
        </Link>
      </section>

      <section className="services-main">
        <div className="services-heading">
          <span>WHAT WE OFFER</span>
          <h2>Our <strong>Services</strong></h2>
          <p>
            Explore our professional services and choose the right
            solution for your project.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="services-card" key={service.title}>
              <div className="services-icon">{service.icon}</div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>

              <Link
                to="/contact"
                state={{ service: service.title }}
                className="service-contact-btn"
              >
                Enquire Now →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="services-cta">
        <div>
          <h2>Looking for a Reliable Service Partner?</h2>
          <p>
            Tell us about your project. Our team is ready to discuss
            your requirements.
          </p>
        </div>

        <Link to="/contact">Contact Us →</Link>
      </section>

    </div>
  );
}

export default Services;
