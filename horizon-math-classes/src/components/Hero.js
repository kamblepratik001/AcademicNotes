import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaGraduationCap, FaChalkboardTeacher } from 'react-icons/fa';
import './Hero.css';

function Hero() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <Container>
        <Row className="align-items-center min-vh-100">
          <Col lg={6} className="hero-content">
            <div className="hero-badge">
              <FaGraduationCap className="me-2" />
              Excellence in Mathematics Education
            </div>
            <h1 className="hero-title">
              <span className="highlight">HORIZON</span><br />
              MATH CLASSES
            </h1>
            <p className="hero-subtitle">
              Empowering Engineering & Polytechnic Students with Expert Mathematics Coaching
            </p>
            <p className="hero-description">
              Specialized coaching for M1, M2, M3, M4, and Discrete Mathematics. 
              Transform your mathematical skills with our experienced faculty and proven teaching methods.
            </p>
            <div className="hero-buttons">
              <Button 
                variant="primary" 
                size="lg" 
                className="cta-button primary-btn"
                onClick={() => scrollToSection('courses')}
              >
                <FaChalkboardTeacher className="me-2" />
                Explore Courses
              </Button>
              <Button 
                variant="outline-light" 
                size="lg" 
                className="cta-button secondary-btn"
                onClick={() => scrollToSection('contact')}
              >
                Contact Us
              </Button>
            </div>
          </Col>
          <Col lg={6} className="hero-illustration">
            <div className="floating-card card-1">
              <div className="card-icon">∫</div>
              <div className="card-text">Calculus</div>
            </div>
            <div className="floating-card card-2">
              <div className="card-icon">∑</div>
              <div className="card-text">Series</div>
            </div>
            <div className="floating-card card-3">
              <div className="card-icon">∂</div>
              <div className="card-text">Differential</div>
            </div>
            <div className="floating-card card-4">
              <div className="card-icon">∞</div>
              <div className="card-text">Infinity</div>
            </div>
            <div className="hero-circle"></div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;
