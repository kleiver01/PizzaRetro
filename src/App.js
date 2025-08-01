import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import ReservationSection from './components/ReservationSection';
import Footer from './components/Footer';
import FullMenuSection from './components/FullMenuSection';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <Header />
      <main>
        <HeroSection />
        <MenuSection />
        <AboutSection />
        <ReservationSection />
        <ContactSection />
        <FullMenuSection />
      </main>
      <Footer />
    </div>
  );
}