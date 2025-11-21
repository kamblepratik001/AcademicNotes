import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavigationBar from './components/NavigationBar';
import Hero from './components/Hero';
import Courses from './components/Courses';
import About from './components/About';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <NavigationBar />
      <Hero />
      <Courses />
      <About />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
