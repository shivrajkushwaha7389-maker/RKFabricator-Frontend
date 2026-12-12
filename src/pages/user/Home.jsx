
import { Link } from "react-router-dom";
import "../../styles/Home.css";

function Home() {
  const services = [
    {
      icon: "🏗️",
      title: "Building Construction",
      description:
        "Complete building construction services with quality materials and professional workmanship.",
    },
    {
      icon: "🛣️",
      title: "CC Road Construction",
      description:
        "Reliable CC road construction for residential, commercial and public projects.",
    },
    {
      icon: "⚙️",
      title: "Fabrication Work",
      description:
        "Steel fabrication, gates, grills, sheds and structural fabrication work.",
    },
    {
      icon: "⚡",
      title: "Electrical Work",
      description:
        "Professional electrical installation, wiring and maintenance services.",
    },
    {
      icon: "🔧",
      title: "Plumbing Work",
      description:
        "Complete plumbing solutions for residential and commercial buildings.",
    },
    {
      icon: "🛗",
      title: "Lift Services",
      description:
        "Lift installation, repair and maintenance services.",
    },
  ];

  const reasons = [
    {
      number: "01",
      title: "Quality Work",
      description:
        "We focus on quality materials and professional workmanship.",
    },
    {
      number: "02",
      title: "Professional Team",
      description:
        "Our focus is on skilled work and dependable project execution.",
    },
    {
      number: "03",
      title: "Customer Satisfaction",
      description:
        "We understand customer needs and work to deliver suitable solutions.",
    },
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            WELCOME TO RK FABRICATION
          </span>

          <h1>
            Building Your Vision
            <span>With Quality &amp; Trust</span>
          </h1>

          <p>
            RK Fabrication provides professional construction,
            fabrication, electrical, plumbing and lift services.
            We focus on quality work, customer satisfaction and
            reliable solutions.
          </p>

          <div className="hero-buttons">
            <Link to="/contact" className="primary-btn">
              Get a Quote
            </Link>

            <Link to="/services" className="outline-btn">
              Explore Services
            </Link>
          </div>

          <div className="hero-features">
            <div>
              <strong>Quality</strong>
              <small>Workmanship</small>
            </div>

            <div>
              <strong>Reliable</strong>
              <small>Services</small>
            </div>

            <div>
              <strong>Trusted</strong>
              <small>Solutions</small>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/images/rk-hero.jpeg"
            alt="RK Fabrication construction work"
          />

          <div className="image-label">
            <span>RK FABRICATION</span>
            <small>Construction &amp; Engineering Services</small>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="home-about">
        <div className="about-image">
          <img
            src="/images/construction.jpeg"
            alt="RK Fabrication construction project"
            loading="lazy"
          />
        </div>

        <div className="about-content">
          <span className="section-tag">
            ABOUT OUR COMPANY
          </span>

          <h2>
            We Build With
            <span>Quality And Commitment</span>
          </h2>

          <p>
            RK Fabrication is focused on providing construction
            and engineering services under one roof. From building
            construction to fabrication and electrical work, our
            goal is to deliver dependable service and quality results.
          </p>

          <ul>
            <li>✓ Quality-focused work</li>
            <li>✓ Professional services</li>
            <li>✓ Customer satisfaction</li>
            <li>✓ Reliable project solutions</li>
          </ul>

          <Link to="/about" className="primary-btn">
            Know More
          </Link>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="home-services">
        <div className="section-heading">
          <span className="section-tag">WHAT WE DO</span>

          <h2>
            Our <span>Services</span>
          </h2>

          <p>
            Complete construction and engineering solutions
            for your requirements.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <Link to="/services">
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section">
        <div className="section-heading">
          <span className="section-tag">WHY CHOOSE US</span>

          <h2>
            Why Choose <span>RK Fabrication?</span>
          </h2>

          <p>
            We believe in quality, commitment and long-term
            customer relationships.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason) => (
            <div className="why-card" key={reason.number}>
              <span>{reason.number}</span>

              <h3>{reason.title}</h3>

              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT BANNER */}
      <section className="home-cta">
        <div className="cta-content">
          <h2>Have a Construction Project?</h2>
          <p>
            Contact RK Fabrication to discuss your requirements.
          </p>
        </div>

        <Link to="/contact" className="cta-btn">
          Contact Us →
        </Link>
      </section>

    </div>
  );
}

export default Home;
