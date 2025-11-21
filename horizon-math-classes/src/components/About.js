import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaAward, FaUsers, FaBook, FaLightbulb } from 'react-icons/fa';
import './About.css';

function About() {
  const stats = [
    { icon: <FaUsers />, number: '500+', label: 'Students Taught' },
    { icon: <FaAward />, number: '95%', label: 'Success Rate' },
    { icon: <FaBook />, number: '5', label: 'Courses Offered' },
    { icon: <FaLightbulb />, number: '10+', label: 'Years Experience' }
  ];

  return (
    <section id="about" className="about-section">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-4 mb-lg-0">
            <div className="about-content">
              <h2 className="about-title">About <span className="highlight">Horizon Math Classes</span></h2>
              <p className="about-text">
                At Horizon Math Classes, we are dedicated to providing exceptional mathematics education 
                to engineering and polytechnic students. Our mission is to make complex mathematical 
                concepts accessible, understandable, and applicable to real-world engineering problems.
              </p>
              <p className="about-text">
                With over a decade of experience in teaching mathematics, our expert faculty members 
                bring a wealth of knowledge and innovative teaching methodologies. We focus on building 
                strong fundamentals while ensuring students develop problem-solving skills that will 
                serve them throughout their academic and professional careers.
              </p>
              <p className="about-text">
                Our comprehensive curriculum covers all essential mathematics courses including M1, M2, 
                M3, M4, and Discrete Mathematics, tailored specifically for engineering students. We 
                combine traditional teaching methods with modern technology to create an engaging and 
                effective learning environment.
              </p>
            </div>
          </Col>
          <Col lg={6}>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
