import React from 'react';
import img from '../assets/cardbg.avif'
import Section1 from '../components/Section1'
import CardSetupSection from '../components/CardSetupSection';

function Services() {
  const featuresData = [
    { category: 'Web Development', title: 'Website Design & Development', href: '/services/websitedesign' },
    { category: 'App Development', title: 'Digital Marketing Solutions', href: '/services/digitalmarketingsolutions' },
    { category: 'Digital Marketing', title: 'Influencer Marketing', href: '/services/influencermarketing' },
    { category: 'Content Writing', title: 'Brand Design & Promotion', href: '/services/branddesign' },
    { category: 'Branding', title: 'Mobile App Development', href: '/services/mobileAppdevelopment' },
    { category: 'Finance', title: 'Web Hosting & Maintenance', href: '/services/webhosting' },
    { category: 'App Development', title: 'Email Support & Services', href: '/services/emailsupport' },
    { category: 'App Development', title: 'Digital Security & Protection', href: '/services/digitalsecurity' },
    { category: 'App Development', title: 'Payment & SMS Gateway Integration', href: '/services/payment&smsgatewayintegration' },
  ];
  return (
    <>
    <div className="pt-[100px]">
      <div className="relative w-full h-[250px] sm:h-[300px] md:h-[350px] overflow-hidden">
        {/* Image background */}
        <img
          src="https://images.pexels.com/photos/5077045/pexels-photo-5077045.jpeg"
          alt="Support Background"
          className="absolute inset-0 w-full h-full object-cover animate-zoomSlow"
          loading="lazy"
        />

        {/* Dark green overlay */}
        <div className="absolute inset-0 bg-[#085c4466]"></div>

        {/* Content container */}
        <div className="relative z-10 flex justify-center items-center h-full uppercase">
          <h1 className="text-white font-geist font-extrabold animate-zoomInText text-[40px] sm:text-[55px] md:text-[70px] leading-tight">
            Services
          </h1>
        </div>
      </div>
    </div>

    <div className='py-[130px]'>
<section className="section container mx-auto px-[15px]">
  {/* Responsive Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {featuresData.slice(0, 8).map((item, index) => (
      <a
        key={index}
        href={item.href}
        className="group bg-[#085c44] p-6 rounded-3xl text-left hover:bg-[#ecf86e] transition duration-300 flex flex-col justify-between relative overflow-hidden h-[300px] md:h-[340px] lg:h-[380px]"
      >
        <div className="relative z-10">
          {/* Responsive Text */}
          {/* <p className="text-[#ecf86e] text-lg md:text-xl group-hover:text-[#043c33] font-geist font-medium">{item.category}</p> */}
          <h3 className="text-white text-2xl md:text-3xl lg:text-4xl group-hover:text-[#043c33] font-geist font-bold mt-2">{item.title}</h3>
        </div>

        {/* Arrow */}
        <img
          src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66a37b6f798b3e57b4262847_arrow-right%20(1).svg"
          alt="Arrow icon"
          className="w-8 h-8 md:w-9 md:h-9 absolute bottom-6 left-6 z-10 transition-filter duration-300 group-hover:invert group-hover:brightness-125"
        />

        {/* Ellipse Decoration */}
        <img
          src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66a37c55c23a26699735353a_Ellipse%20670.avif"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 opacity-0 transform -translate-x-3 -translate-y-19 duration-500 transition-transform group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
          style={{ transformStyle: 'preserve-3d', zIndex: 0, transform: 'translateX(-10px) translateY(-0px)' }}
        />
      </a>
    ))}
  </div>

  {/* Single Centered Card Responsive */}
  <div className="grid grid-cols-1 md:grid-cols-3 mt-6">
    <div className="col-span-1 md:col-start-2 md:col-end-3 flex justify-center">
      <a
        href={featuresData[8].href}
        className="group bg-[#085c44] w-full md:w-[365px] p-6 rounded-3xl text-left hover:bg-[#ecf86e] transition duration-300 flex flex-col justify-between relative overflow-hidden h-[300px] md:h-[340px] lg:h-[380px] "
      >
        <div className="relative z-10">
          {/* <p className="text-[#ecf86e] text-lg md:text-xl group-hover:text-[#043c33] font-geist font-medium">{featuresData[8].category}</p> */}
          <h3 className="text-white text-2xl md:text-3xl lg:text-4xl group-hover:text-[#043c33] font-geist font-bold mt-2">{featuresData[8].title}</h3>
        </div>

        <img
          src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66a37b6f798b3e57b4262847_arrow-right%20(1).svg"
          alt="Arrow icon"
          className="w-8 h-8 md:w-9 md:h-9 absolute bottom-6 left-6 z-10 transition-filter duration-300 group-hover:invert group-hover:brightness-125"
        />
        <img
          src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66a37c55c23a26699735353a_Ellipse%20670.avif"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 opacity-0 transform -translate-x-3 -translate-y-19 duration-500 transition-transform group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
          style={{ transformStyle: 'preserve-3d', zIndex: 0, transform: 'translateX(-0px) translateY(0px)' }}
        />
      </a>
    </div>
  </div>
</section>


</div>
<Section1 />
<CardSetupSection />
    </>
  );
}

export default Services;
