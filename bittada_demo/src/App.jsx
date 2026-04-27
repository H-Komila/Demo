import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesPreview from './components/ServicesPreview';
import FeaturedPros from './components/FeaturedPros';
import InspoGallery from './components/InspoGallery';
import PopularProducts from './components/PopularProducts';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ServicesPreview />
        <FeaturedPros />
        <InspoGallery />
        <PopularProducts />
        <TrustSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
