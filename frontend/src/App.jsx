import React from 'react';
import HeroSection from './components/HeroSection';
import FloatingElementsSection from './components/FloatingElementsSection';
import AboutSection from './components/AboutSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import FeaturedDestinationsSection from './components/FeaturedDestinationsSection';
import YogaWellnessSection from './components/YogaWellnessSection';
import ContactForm from './components/ContactForm';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div>
      <HeroSection />
      <FloatingElementsSection />
      <AboutSection />
      <WhyChooseUsSection />  
      <FeaturedDestinationsSection />
      <YogaWellnessSection />
      <ContactForm />
      <Toaster position="top-center" reverseOrder={false} />
    </div>
  );
}

export default App;
