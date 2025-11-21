import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col lg={4} md={6} className="mb-4 mb-lg-0">
            <div className="footer-brand">
              <h3><span className="highlight">HORIZON</span> MATH CLASSES</h3>
              <p>
                Empowering engineering students with quality mathematics education. 
                Building strong foundations for a successful career.
              </p>
            </div>
          </Col>
          
          <Col lg={2} md={6} className="mb-4 mb-lg-0">
            <div className="footer-links">
              <h5>Quick Links</h5>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#courses">Courses</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          </Col>
          
          <Col lg={3} md={6} className="mb-4 mb-lg-0">
            <div className="footer-links">
              <h5>Courses</h5>
              <ul>
                <li><a href="#courses">Mathematics - I</a></li>
                <li><a href="#courses">Mathematics - II</a></li>
                <li><a href="#courses">Mathematics - III</a></li>
                <li><a href="#courses">Mathematics - IV</a></li>
                <li><a href="#courses">Discrete Mathematics</a></li>
              </ul>
            </div>
          </Col>
          
          <Col lg={3} md={6}>
            <div className="footer-social">
              <h5>Follow Us</h5>
              <p>Stay connected with us on social media</p>
              <div className="social-icons">
                <a href="#facebook" aria-label="Facebook"><FaFacebook /></a>
                <a href="#twitter" aria-label="Twitter"><FaTwitter /></a>
                <a href="#instagram" aria-label="Instagram"><FaInstagram /></a>
                <a href="#linkedin" aria-label="LinkedIn"><FaLinkedin /></a>
                <a href="#youtube" aria-label="YouTube"><FaYoutube /></a>
              </div>
            </div>
          </Col>
        </Row>
        
        <div className="footer-bottom">
          <Row>
            <Col md={6} className="text-center text-md-start mb-2 mb-md-0">
              <p>&copy; {currentYear} Horizon Math Classes. All rights reserved.</p>
            </Col>
            <Col md={6} className="text-center text-md-end">
              <p>
                <a href="#privacy">Privacy Policy</a> | <a href="#terms">Terms of Service</a>
              </p>
            </Col>
          </Row>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
