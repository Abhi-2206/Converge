import { useState } from 'react';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import FeaturedEventsSection from '../components/landing/FeaturedEventsSection';
import CategoriesSection from '../components/landing/CategoriesSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import OrganizerPromoSection from '../components/landing/OrganizerPromoSection';
import TestimonialsSection from '../components/landing/TestimonialsSection';
import Footer from '../components/landing/Footer';

export default function LandingPage() {
  const [searchFilter, setSearchFilter] = useState({ query: '', city: 'All Cities' });

  return (
    <div className="min-h-screen bg-[#07070b] text-[#f5f3ee]">
      <Navbar />
      <main>
        <HeroSection onQuickSearch={setSearchFilter} />
        <FeaturedEventsSection searchFilter={searchFilter} />
        <CategoriesSection />
        <HowItWorksSection />
        <OrganizerPromoSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
