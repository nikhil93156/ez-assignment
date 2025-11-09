import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from './components/Hero';
import Contact from './components/Contact.jsx';
import Nav from './components/Nav.jsx';
import AboutUs from './components/aboutPage/AboutUs.jsx';
import Service from './components/servicepage/Service.jsx';

function App() {

  // allow vertical scrolling on small screens, keep hidden on md+
  return (
    // FIX: 'h-screen' ensures full viewport height, and 'overflow-hidden' prevents scrollbars.
    // Using inline style for the custom hex color since no config is available.
    <div className="h-screen overflow-y-auto md:overflow-hidden" style={{ background: "#FDD0C1" }}>
      <Router>
        <Nav />    
        <main className="h-full">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<AboutUs />}/>
            <Route path="/services" element={<Service />} />
          </Routes>
        </main>
      </Router>
    </div>
  )
}

export default App