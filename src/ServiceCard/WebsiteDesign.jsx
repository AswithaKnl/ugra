import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaCode, FaMobileAlt, FaRocket } from 'react-icons/fa'; // Example icons


function WebsiteDesign() {
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  useEffect(() => {
    fetch('http://localhost/ugra/src/api/services.php')
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((s) => s.name === 'Website Design & Development');
        setService(found);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!service) return <p>Service not found.</p>;

  const features = service.features?.split('\n') || [];

  return (
    <>
      <div className="pt-[100px]">
        <div className="relative w-full h-[250px] sm:h-[300px] md:h-[400px] overflow-hidden">
          {/* Image background */}
          <img
            src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66ace77988acd68fbd82338e_Vector.avif"
            alt="Support Background"
            className="absolute bottom-0 left-0 w-full h-[700px] object-cover object-bottom animate-zoomSlow"
            loading="lazy"
          />

          {/* Dark green overlay */}
          <div className="absolute inset-0 bg-[#085c4466]"></div>

          {/* Content container */}
          <div className="relative z-10 flex justify-center items-center h-full uppercase">
            <h1 className="text-white font-geist font-extrabold animate-zoomInText text-[40px] sm:text-[55px] md:text-[70px] leading-tight">
              Website Design & Development
            </h1>
          </div>
        </div>
      </div>
      <section className="pt-[80px] pb-[100px]">
        <div
          className="container mx-auto px-4 max-w-6xl"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <h2 className="text-5xl text-[#043c33] font-bold text-center font-geist mb-6">
            {service.name}
          </h2>
          <p className="text-lg text-center text-[#085c44] leading-relaxed mb-8">
            {service.description_short}
          </p>

   <img
  src={`/assets/${service.image}`}  // becomes /assets/ser1.jpg
  alt={service.name}
  className="rounded-3xl w-full"
  loading="lazy"
  data-aos="zoom-in"
  data-aos-duration="800"
/>


          <h3
            className="text-4xl font-geist font-bold text-left text-[#043c33] mb-10 mt-6"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Key Features
          </h3>

       <>
  <div
    className="space-y-8 font-geist text-[#085c44] text-base leading-relaxed"
    data-aos="fade-up"
    data-aos-duration="1000"
  >
    {features.map((feature, index) => {
      const [description] = feature.split('|');

      return (
        <div
          key={index}
          className="feature-item"
          dangerouslySetInnerHTML={{ __html: description?.trim() }}
        />
      );
    })}
  </div>

  <style>
    
    {`
      .feature-item h2 {
        font-weight: 700; /* bold */
        font-size: 1.5rem; /* increase size, adjust as needed */
        color: #043c33; /* match your theme color */
      }
      .feature-item ul,
      .feature-item ol {
        display: block !important;
        margin-left: 1.5rem !important;
        padding-left: 1rem !important;
        list-style-position: inside !important;
        list-style-type: disc !important;
        color: #085c44 !important;
      }

      .feature-item li {
        display: list-item !important;
        margin-bottom: 0.25rem !important;
      }
    `}
  </style>
</>



        </div>
      </section>
    </>
  );
}

export default WebsiteDesign;
