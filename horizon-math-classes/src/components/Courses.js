import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaCalculator, FaChartLine, FaCube, FaInfinity, FaProjectDiagram } from 'react-icons/fa';
import './Courses.css';

function Courses() {
  const courses = [
    {
      id: 1,
      icon: <FaCalculator />,
      title: 'Mathematics - I (M1)',
      topics: ['Differential Calculus', 'Integral Calculus', 'Matrices', 'Differential Equations'],
      description: 'Foundation course covering essential calculus and matrix theory for engineering students.',
      color: '#667eea'
    },
    {
      id: 2,
      icon: <FaChartLine />,
      title: 'Mathematics - II (M2)',
      topics: ['Vector Calculus', 'Fourier Series', 'Laplace Transforms', 'Complex Variables'],
      description: 'Advanced mathematical concepts including transforms and vector analysis.',
      color: '#f093fb'
    },
    {
      id: 3,
      icon: <FaCube />,
      title: 'Mathematics - III (M3)',
      topics: ['Probability', 'Statistics', 'Linear Algebra', 'Numerical Methods'],
      description: 'Statistical methods and numerical techniques for engineering applications.',
      color: '#4facfe'
    },
    {
      id: 4,
      icon: <FaInfinity />,
      title: 'Mathematics - IV (M4)',
      topics: ['Complex Analysis', 'Partial Differential Equations', 'Z-Transforms', 'Optimization'],
      description: 'Higher mathematics covering complex analysis and optimization techniques.',
      color: '#43e97b'
    },
    {
      id: 5,
      icon: <FaProjectDiagram />,
      title: 'Discrete Mathematics (DM)',
      topics: ['Set Theory', 'Graph Theory', 'Combinatorics', 'Logic & Boolean Algebra'],
      description: 'Fundamental discrete structures essential for computer science and engineering.',
      color: '#fa709a'
    }
  ];

  return (
    <section id="courses" className="courses-section">
      <Container>
        <div className="section-header">
          <h2 className="section-title">Our Courses</h2>
          <p className="section-subtitle">
            Comprehensive Mathematics Coaching for Engineering & Polytechnic Students
          </p>
        </div>
        <Row>
          {courses.map((course, index) => (
            <Col lg={4} md={6} key={course.id} className="mb-4">
              <Card 
                className="course-card"
                style={{ '--card-color': course.color }}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <Card.Body>
                  <div className="course-icon" style={{ background: course.color }}>
                    {course.icon}
                  </div>
                  <Card.Title className="course-title">{course.title}</Card.Title>
                  <Card.Text className="course-description">
                    {course.description}
                  </Card.Text>
                  <div className="course-topics">
                    <h6>Key Topics:</h6>
                    <ul>
                      {course.topics.map((topic, idx) => (
                        <li key={idx}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Courses;
