
import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div>
          <h2>RK FABRICATION</h2>
          <p>
            Quality construction, fabrication and engineering
            services you can trust.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Our Services</h3>
          <p>Building Construction</p>
          <p>CC Road Construction</p>
          <p>Fabrication Work</p>
          <p>Electrical & Plumbing</p>
          <p>Lift Services</p>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p>
            Phone: <a href="tel:+917974623505">+91 7974623505</a>
          </p>
          <p>
            Email: <a href="mailto:rkfabricator@gmail.com">
              rkfabricator@gmail.com
            </a>
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} RK Fabrication. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
