import React, { useState, useEffect } from 'react';
import './index.css';

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Added this line to fix the error

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Auto-slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToSlide = (index) => setCurrentSlide(index);

  const slides = [
    {
      type: 'general',
      headline: 'WE HELP OPEN BUSINESS',
      services: ['SUPERSTORE', 'CAFE', 'DELIVERY KITCHEN', 'SHOP'],
      button: 'Know More >',
      background: 'url(https://static.wixstatic.com/media/e7f796_bd87e5ba2ed4408e9b9d77b495bf84c0~mv2.jpg/v1/fill/w_2304,h_662,al_c,q_85,enc_avif,quality_auto/e7f796_bd87e5ba2ed4408e9b9d77b495bf84c0~mv2.jpg)'
    },
    {
      type: 'service',
      headline: 'SUPERSTORE',
      subheadline: 'Make IT HAPPEN',
      background: 'url(https://static.wixstatic.com/media/e7f796_70a1c9c47623428b87e9d45ea9990167~mv2.jpg/v1/fill/w_2851,h_819,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/e7f796_70a1c9c47623428b87e9d45ea9990167~mv2.jpg)'
    },
    {
      type: 'service',
      headline: 'DELIVERY KITCHEN',
      subheadline: 'Make IT HAPPEN',
      background: 'url(https://static.wixstatic.com/media/e7f796_d6be80a0af84427b9b92dcef9f5ab1ed~mv2.jpg/v1/fill/w_2851,h_819,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/e7f796_d6be80a0af84427b9b92dcef9f5ab1ed~mv2.jpg)'
    },
    {
      type: 'service',
      headline: 'CAFE',
      subheadline: 'Make IT HAPPEN',
      background: 'url(https://static.wixstatic.com/media/e7f796_4da14339e54a4a17913b94a28cf0456e~mv2.jpg/v1/fill/w_1280,h_368,al_c,q_85,enc_avif,quality_auto/e7f796_4da14339e54a4a17913b94a28cf0456e~mv2.jpg)'
    }
  ];

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <h1 className="logo">ABC Consultancy</h1>
          <button className={`hamburger ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <li><a href="#" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About ABC</a></li>
            <li><a href="#services" onClick={() => setIsMenuOpen(false)}>Our Services</a></li>
            <li><a href="#superstore" onClick={() => setIsMenuOpen(false)}>Superstore</a></li>
            <li><a href="#cafe" onClick={() => setIsMenuOpen(false)}>Cafe</a></li>
            <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
            <li><a href="#" onClick={() => setIsMenuOpen(false)}>Blog</a></li>
            <li><a href="#contact" className="enquiry-btn" onClick={() => setIsMenuOpen(false)}>Send Enquiry</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="carousel">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: slide.background, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div className="slide-content container">
                {slide.type === 'general' ? (
                  <>
                    <h2 className="general-headline">{slide.headline}</h2>
                    <div className="services-list">
                      {slide.services.map((service, i) => (
                        <p key={i} className="service-item">{service}</p>
                      ))}
                    </div>
                    <a href="#" className="know-more-btn">{slide.button}</a>
                  </>
                ) : (
                  <>
                    <h2 className="service-headline">{slide.headline}</h2>
                    <p className="subheadline">{slide.subheadline}</p>
                  </>
                )}
              </div>
            </div>
          ))}

          {/* Arrows */}
          <button className="arrow left" onClick={prevSlide}>&lt;</button>
          <button className="arrow right" onClick={nextSlide}>&gt;</button>

          {/* Dots */}
          <div className="dots">
            {slides.map((_, index) => (
              <span
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              ></span>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <div className="services-hero">
            <h3 className="services-title">Take the right first step</h3>
            <p className="services-subtitle">Let us help you make the right decision in opening a new business and significantly shorten the learning curve</p>
            <p className="services-subtitle">Our team at Eagle Peak Consultancy has over 12 years experience in business development and executions.</p>
            <p className="services-subtitle">We have successfully set up ~200 cafe, shops and kitchens</p>
          </div>
          <div className="services-grid">
            <div className="service-card" style={{ backgroundImage: 'url(/img1.jpg)' }}>
              <h4 className="service-title">WHAT WE DO</h4>
              <p className="service-text">We are a specialized  retail business consultancy group....</p>
            </div>
            <div className="service-card" style={{ backgroundImage: 'url(/img2.jpg)' }}>
              <h4 className="service-title">SUPERSTORE</h4>
              <p className="service-text">Have a vision to open a supermarket? Let us execute...</p>
            </div>
            <div className="service-card" style={{ backgroundImage: 'url(/img3.jpg)' }}>
              <h4 className="service-title">CAFE</h4>
              <p className="service-text">With 125 cafes in India and abroad, we make the right partner for your cafe venture...</p>
            </div>
            <div className="service-card" style={{ backgroundImage: 'url(/img4.jpg)' }}>
              <h4 className="service-title">DELIVERY KITCHEN</h4>
              <p className="service-text">Food is serious business. Let us help you open a delivery kitchen...</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="about">
        <div className="container">
          <h3>About Us</h3>
          <p>
            We are a specialized retail business consultancy group that provides end-to-end solutions to open and successfully operate
            business ventures including supermarkets, cafes, delivery kitchens, and food joints.
          </p>
          <div className="contact-info">
            <p>A223 Somdutt Chambers 1, Bhikaji Cama Place, New Delhi 110066</p>
            <p><a href="mailto:info@abcconsultancy.com">info@abcconsultancy.com</a></p>
            <p>Tel: +91 95994 40925</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h3>Send Enquiry</h3>
          <div className="contact-form">
            <input type="text" placeholder="Name" className="form-input" />
            <input type="email" placeholder="Email" className="form-input" />
            <textarea placeholder="Your Message" className="form-input" rows="4"></textarea>
            <button className="submit-btn">Submit</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 by ABC Consultancy</p>
      </footer>
    </div>
  );
};

export default App;