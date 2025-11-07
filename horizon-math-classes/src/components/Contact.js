import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: ''
  });
  
  const [validated, setValidated] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
    } else {
      setShowSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        course: '',
        message: ''
      });
      setValidated(false);
      
      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    }
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: 'Phone',
      info: '+91 98765 43210',
      color: '#667eea'
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      info: 'info@horizonmathclasses.com',
      color: '#f093fb'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Address',
      info: '123 Education Street, City, State - 560001',
      color: '#4facfe'
    },
    {
      icon: <FaClock />,
      title: 'Working Hours',
      info: 'Mon - Sat: 8:00 AM - 8:00 PM',
      color: '#43e97b'
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <Container>
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
        
        <Row>
          <Col lg={6} className="mb-4 mb-lg-0">
            <div className="contact-info-wrapper">
              {contactInfo.map((item, index) => (
                <div key={index} className="contact-info-card">
                  <div className="contact-info-icon" style={{ background: item.color }}>
                    {item.icon}
                  </div>
                  <div className="contact-info-content">
                    <h5>{item.title}</h5>
                    <p>{item.info}</p>
                  </div>
                </div>
              ))}
            </div>
          </Col>
          
          <Col lg={6}>
            <div className="contact-form-wrapper">
              {showSuccess && (
                <Alert variant="success" onClose={() => setShowSuccess(false)} dismissible>
                  Thank you for contacting us! We'll get back to you soon.
                </Alert>
              )}
              
              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                  <Form.Control.Feedback type="invalid">
                    Please provide your name.
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                  <Form.Control.Feedback type="invalid">
                    Please provide a valid email.
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                  />
                  <Form.Control.Feedback type="invalid">
                    Please provide your phone number.
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Course Interested In</Form.Label>
                  <Form.Select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a course</option>
                    <option value="M1">Mathematics - I (M1)</option>
                    <option value="M2">Mathematics - II (M2)</option>
                    <option value="M3">Mathematics - III (M3)</option>
                    <option value="M4">Mathematics - IV (M4)</option>
                    <option value="DM">Discrete Mathematics (DM)</option>
                    <option value="All">All Courses</option>
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    Please select a course.
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                    required
                  />
                  <Form.Control.Feedback type="invalid">
                    Please provide a message.
                  </Form.Control.Feedback>
                </Form.Group>

                <Button type="submit" className="submit-btn">
                  Send Message
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;
