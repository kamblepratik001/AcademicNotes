import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { 
  FaChalkboardTeacher, 
  FaClock, 
  FaBookOpen, 
  FaUserGraduate, 
  FaLaptop, 
  FaCertificate 
} from 'react-icons/fa';
import './Features.css';

function Features() {
  const features = [
    {
      icon: <FaChalkboardTeacher />,
      title: 'Expert Faculty',
      description: 'Learn from experienced professors with 10+ years of teaching expertise in engineering mathematics.',
      color: '#667eea'
    },
    {
      icon: <FaClock />,
      title: 'Flexible Timings',
      description: 'Multiple batch timings available to suit your college schedule and personal commitments.',
      color: '#f093fb'
    },
    {
      icon: <FaBookOpen />,
      title: 'Comprehensive Study Material',
      description: 'Access to detailed notes, practice problems, and previous year question papers.',
      color: '#4facfe'
    },
    {
      icon: <FaUserGraduate />,
      title: 'Small Batch Size',
      description: 'Limited students per batch ensuring personalized attention and doubt clearing sessions.',
      color: '#43e97b'
    },
    {
      icon: <FaLaptop />,
      title: 'Online & Offline Classes',
      description: 'Choose between in-person classes or attend from home with our online learning platform.',
      color: '#fa709a'
    },
    {
      icon: <FaCertificate />,
      title: 'Regular Assessments',
      description: 'Weekly tests and mock exams to track your progress and prepare you for university exams.',
      color: '#fee140'
    }
  ];

  return (
    <section id="features" className="features-section">
      <Container>
        <div className="section-header">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">
            Discover what makes Horizon Math Classes the best choice for your mathematics education
          </p>
        </div>
        <Row>
          {features.map((feature, index) => (
            <Col lg={4} md={6} key={index} className="mb-4">
              <Card className="feature-card">
                <Card.Body>
                  <div className="feature-icon" style={{ background: feature.color }}>
                    {feature.icon}
                  </div>
                  <Card.Title className="feature-title">{feature.title}</Card.Title>
                  <Card.Text className="feature-description">
                    {feature.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Features;
