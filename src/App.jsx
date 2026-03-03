import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [activeService, setActiveService] = useState(null);
  const [showContent, setShowContent] = useState(false);

  const services = [
    { id: 1, title: "Social Media Management", color: "#3b82f6", icon: "🖥️" },
    { id: 2, title: "Search Engine Optimization", color: "#ef4444", icon: "⚙️" },
    { id: 3, title: "Design", color: "#22c55e", icon: "🖋️" },
    { id: 4, title: "Ads", color: "#f59e0b", icon: "📺" },
  ];

  useEffect(() => {
    setTimeout(() => setShowContent(true), 300);
  }, []);

  return (
    <div className={`app ${showContent ? "visible" : "hidden"}`}>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon">🔷</div>
          <div>
            <h2>Agency</h2>
            <small>Creative</small>
          </div>
        </div>
        <ul className="nav-links">
          <li><a href="#home" className="active">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#projects">Projects</a></li>
        </ul>
        <button className="btn-outline">Contact us</button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <h1 className="hero-title">
          Make your dream <br /> business goal come true
        </h1>
        <p className="hero-subtitle">
          We help your business reach its goals while you focus on what you love.
        </p>
        <button className="btn-primary">Start Project</button>

        <div className="hero-image-container">
          <img
            src="https://images.unsplash.com/photo-1581090700227-5b92f4ff03c2?auto=format&fit=crop&w=800&q=80"
            alt="Team working"
            className="hero-image"
          />
          <div className="tag done">
            <span>⭐ GREAT PROJECT</span>
            <strong>800+ Done</strong>
          </div>
          <div className="tag testimonial">
            <strong>Bill Adams</strong> <br />
            CEO agency <br />
            "This team is really the best in its field!"
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team" id="about">
        <small className="section-label">About Us</small>
        <h2>Our Team</h2>
        <div className="team-content">
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80"
            alt="Team members"
            className="team-image"
          />
          <div className="team-text">
            <p>
              We create creative strategies to help your business reach its goals. Our team improves your income by providing professional services that make your brand shine.
            </p>
            <p>
              Our strategies ensure your content is engaging and attracts the right audience, helping your business grow faster.
            </p>
            <div className="btn-group">
              <button className="btn-primary">About Us</button>
              <button className="btn-outline">Our Story</button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <small className="section-label">Our Services</small>
        <h2>Perfect and Fast Movement</h2>
        <p className="services-desc">
          We provide professional services tailored to help your business grow faster and more efficiently.
        </p>
        <a href="#readmore" className="read-more">Read more →</a>

        <div className="services-grid">
          {services.map((service) => (
            <div
              key={service.id}
              className={`service-card ${activeService === service.id ? "active" : ""}`}
              style={{ borderColor: service.color }}
              onClick={() => setActiveService(service.id)}
            >
              <div className="service-icon" style={{ backgroundColor: service.color }}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="portfolio" id="projects">
        <small className="section-label">Our Portfolio</small>
        <h2>What We Do</h2>
        <p className="portfolio-desc">
          All our projects are designed to improve user experience and deliver measurable results for our clients.
        </p>
        <div className="portfolio-items">
          <div className="portfolio-item">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80"
              alt="Project 1"
              className="portfolio-img"
            />
            <h3>Project One</h3>
          </div>
          <div className="portfolio-item">
            <img
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=400&q=80"
              alt="Project 2"
              className="portfolio-img"
            />
            <h3>Project Two</h3>
          </div>
          <div className="portfolio-item">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80"
              alt="Project 3"
              className="portfolio-img"
            />
            <h3>Project Three</h3>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© 2026 Agency Creative. All rights reserved.</p>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

export default App;