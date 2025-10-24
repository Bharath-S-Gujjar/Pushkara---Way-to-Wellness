import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FloatingElementsSection from './components/FloatingElementsSection';
import AboutSection from './components/AboutSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import FeaturedDestinationsSection from './components/FeaturedDestinationsSection';
import YogaWellnessSection from './components/YogaWellnessSection';
import ContactForm from './components/ContactForm';
import { Toaster } from 'react-hot-toast';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <HeroSection />
      <FloatingElementsSection />
      <AboutSection />
      <WhyChooseUsSection />  
      <FeaturedDestinationsSection />
      <YogaWellnessSection />
      <ContactForm />
      <Toaster position="top-center" reverseOrder={false} />
      <Footer />
    </div>
  );
}

export default App;
