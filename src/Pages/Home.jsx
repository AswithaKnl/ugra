// src/Pages/Home.jsx
import React from 'react';
import Section from '../components/Section';
import Section1 from '../components/Section1';
import Section2 from '../components/Section2';
import Section3 from '../components/Section3';
import CardSetupSection from '../components/CardSetupSection';
import Review from '../components/Review';
import Section5 from '../components/Section5';
import ResourcesSection from '../components/ResourcesSection';
import Section6 from '../components/Section6';

function Home() {
  return (
    <>
      {/* Sections */}
      <Section />
      <Section1 />
      <div className="pb-[40px] sm:pb-[80px] md:pb-[130px]">
        <Section2 />
        {/* <Section3 /> */}
        <Section6 />
      </div>
      <CardSetupSection />
      <Review />
      <Section5 />
      {/* <ResourcesSection /> */}
    </>
  );
}

export default Home;
