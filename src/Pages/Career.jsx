import React from 'react';
import icon from '../assets/icon.svg';
import careerimg from '../assets/careerimg.jpeg';
import { FaMapMarkerAlt, FaBriefcase } from 'react-icons/fa';
import CareersTabs from '../components/Career1';


function Career() {
  const jobs = [
    {
      title: 'PHP Developer',
      type: 'Full-Time',
      location: 'Hyderbad',
    },
    {
      title: 'SEO Analysts',
      type: 'Full-Time',
      location: 'Hyderabad',
    },
    {
      title: 'UI/UX Designer',
      type: 'Full-Time',
      location: 'Hyderabad',
    },
  ];
  return (
    <>
      {/* Hero Section */}
      <div className="pt-[100px]">
        <div className="relative w-full h-[350px] overflow-hidden">
          <img
            src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66ab3843b763597ab03cd1a2_pexels-karolina-grabowska-4475523.avif"
            alt="Support Background"
            className="absolute inset-0 w-full h-full object-cover animate-zoomSlow"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#085c4466]"></div>
          <div className="relative z-10 flex justify-center items-center h-full uppercase">
            <h1 className="text-white font-geist text-[70px] font-extrabold animate-zoomInText sm:text-[50px] md:text-[70px] lg:text-[70px]">
              Career
            </h1>
          </div>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-[100px] px-[20px] bg-white">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-10">
          {/* Left Text */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center bg-[#ecf86e] rounded-3xl px-3 py-1 font-geist font-semibold tracking-wider w-max mb-4 mx-auto lg:mx-0">
              <img src={icon} alt="icon" className="w-4 h-4 object-contain mr-2" />
              <span className="text-[#186144]">Career</span>
            </div>
            <h2 className="text-4xl font-extrabold text-[#043c33] mb-4 font-geist">
              We Need Creative People for Creative Work
            </h2>
            <p className="text-base text-[#085C44] font-geist mb-4">
              UGRA is where creative minds thrive. We empower individuals to innovate, grow,  
              and bring bold ideas to life in a dynamic environment.
            </p>

            <h4 className="text-2xl font-bold text-[#043c33] mt-6 mb-2 font-geist">Teamwork</h4>
            <p className="text-sm text-[#085C44] font-geist mb-4">
              UGRA believes that great ideas are born from collaboration. We value team-driven innovation  
              and recognize every voice behind our success. Together, we build bold and creative solutions.
            </p>

            <h4 className="text-2xl font-bold text-[#043c33] mt-6 mb-2 font-geist">The Best Work Environment</h4>
            <p className="text-sm text-[#085C44] font-geist">
              UGRA fosters a supportive, inclusive workplace especially for women to thrive creatively.  
              We empower fresh ideas in a culture built on freedom and innovation.  
              A great environment inspires our teams to deliver their best work.
            </p>
          </div>

          {/* Right Image */}
          <div className="lg:w-1/2">
            <img
              src={careerimg}
              alt="career"
              className="w-full h-auto max-h-[500px] rounded-[20px] object-cover shadow-xl"
            />
          </div>
        </div>
      </section>
      {/* Unique Open Positions Section */}
      <CareersTabs />



      {/* CTA Banner */}
      {/* <section className="bg-[#085C44] py-10 px-4 text-center text-white font-geist">
        <h3 className="text-2xl font-bold mb-2">Can't find the right role?</h3>
        <p className="mb-4">We're always looking for talented people. Drop us your resume!</p>
        <button className="bg-[#ecf86e] text-[#043c33] px-6 py-2 rounded-full font-semibold hover:bg-yellow-300 transition">
          Send Resume
        </button>
      </section> */}
    </>
  );
}

export default Career;
