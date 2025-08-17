import React from 'react';
import NavigationBar from './components/Header';
import MainBanner from './components/Hero';
import CompanyVision from './components/Mission';
import ItemDisplay from './components/ProductGrid';
import CustomerReview from './components/Testimonial';
import SocialEffect from './components/Impact';
import BottomSection from './components/Footer';

function MainApplication() {
  return (
    <>
      <NavigationBar />
      <MainBanner />
      <CompanyVision />
      <ItemDisplay />
      <CustomerReview />
      <SocialEffect />
      <BottomSection />
    </>
  );
}

export default MainApplication;
