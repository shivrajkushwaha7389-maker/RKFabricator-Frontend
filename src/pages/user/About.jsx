
import { Link } from "react-router-dom";
import "../../styles/About.css";

function About() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About RK Fabricator</h1>
        <p>Building Trust Through Quality Work</p>
      </section>

      {/* Company Introduction */}
      <section className="about-intro">
        <div className="about-intro-image">
          <img
            src="/images/my-work.png"
            alt="RK Fabricator construction work"
          />
        </div>

        <div className="about-intro-content">
          <span className="about-tag">WHO WE ARE</span>
          <h2>Your Trusted Construction & Fabrication Partner</h2>

          <p>
            Welcome to RK Fabricator. We provide reliable construction,
            fabrication and technical services with a focus on quality,
            safety and customer satisfaction.
          </p>

          <p>
            With 10+ years of experience, we aim to deliver dependable
            solutions for every project, from building construction
            to fabrication and other technical works.
          </p>

          <div className="experience-box">
            <h3>10+</h3>
            <p>Years of Experience</p>
          </div>

          <Link to="/contact" className="about-btn">
            Contact Us →
          </Link>
        </div>
      </section>

      {/* Head Section */}
      <section className="head-section">
        <div className="head-content">
          <span className="about-tag">OUR LEADERSHIP</span>
          <h2>Meet Our Head</h2>

          <p>
            Our team is guided by experienced leadership with a strong
            focus on quality work, commitment and customer satisfaction.
          </p>

          <p>
            We believe in completing every project with dedication,
            responsibility and professional standards.
          </p>
        </div>

   <div className="head-image">
  <img
    src="/images/head.jpeg"
    alt="Ravi Kumar Kushwaha"
  />
  <h3>Ravi Kumar Kushwaha</h3>
  <p>Head – RK Fabricator</p>
</div>
      </section>

      {/* Our Work Section */}
      <section className="about-work">
        <div className="about-work-heading">
          <span className="about-tag">OUR WORK</span>
          <h2>Quality Work, Strong Foundation</h2>
          <p>
            We focus on delivering quality construction and fabrication
            work for our customers.
          </p>
        </div>

        <div className="about-work-image">
          <img
            src="/images/our-work.jpeg"
            alt="RK Fabricator project work"
          />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why">
        <h2>Why Choose RK Fabricator?</h2>

        <div className="about-why-grid">
          <div className="about-why-card">
            <span>🏆</span>
            <h3>10+ Years Experience</h3>
            <p>Experienced team and practical knowledge.</p>
          </div>

          <div className="about-why-card">
            <span>🛠️</span>
            <h3>Quality Work</h3>
            <p>Focus on quality and proper execution.</p>
          </div>

          <div className="about-why-card">
            <span>🤝</span>
            <h3>Customer Support</h3>
            <p>We value our customers and their requirements.</p>
          </div>

          <div className="about-why-card">
            <span>🏗️</span>
            <h3>Multiple Services</h3>
            <p>Construction, fabrication and technical services.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
