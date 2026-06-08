import React from 'react';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import SmoothScroll from './components/SmoothScroll';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Offer from './sections/Offer';
import Testimonials from './sections/Testimonials';
import Newsletter from './sections/Newsletter';
import Footer from './sections/Footer';

function App() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white text-primary-dark dark:bg-primary-dark dark:text-white transition-colors duration-300">
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Offer />
          <Testimonials />
          <Newsletter />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default App;
