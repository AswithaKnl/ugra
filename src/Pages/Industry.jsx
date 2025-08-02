import React from 'react';
import {
  FiZap,
  FiShoppingCart,
  FiFeather,
  FiBriefcase,
  FiCpu,
} from 'react-icons/fi';
import { FaPills } from 'react-icons/fa';
import img from '../assets/plan.png';
import img2 from '../assets/ii.png';
import img3 from '../assets/pill2.png';

function Industry() {
  const features = [
    {
  title: 'Pharmaceuticals & Healthcare',
  description:
    'Empowering pharma companies and healthcare providers with compliant, informative, and responsive digital platforms. Patient education, telehealth integration, and SEO‑optimized content.',
  clients: '10M+',
  link: '/industries/pharmaceuticals',
  bgColor: 'bg-[#ebeeee]',
  icon: <FaPills className="text-[#085C44] w-10 h-10" />, // Bold, scalable
  descMarginTop: 'mt-[56px]',
},
    {
      title: 'Electrical, Transformers & Power',
      description:
        'Showcasing industrial capability through robust B2B websites and content-rich portfolios. Engineering case studies, lead-gen strategies, and product catalogs.',
      clients: '2M+',
      link: '/industries/electrical',
      bgColor: 'bg-[#ebeeee]',
      icon: <FiZap className="text-[#085c44] mt-1 flex-shrink-0" size={30} />,
      descMarginTop: 'mt-[40px]',
    },
    {
      title: 'E-commerce & Retail',
      description:
        'Custom e-commerce solutions that boost conversions and simplify customer journeys. Cart optimization, influencer campaigns, and payment gateway integration.',
      clients: '1M+',
      link: '/industries/e-commerce',
      bgColor: 'bg-[#ebeeee]',
      icon: <FiShoppingCart className="text-[#085c44] mt-1 flex-shrink-0" size={30} />,
      descMarginTop: 'mt-[79px]',
    },
    {
      title: 'Infrastructure & Construction',
      description:
        'Digitalizing blueprints and projects with visually appealing and functionality-driven websites. Project portfolios, RERA compliance, investor dashboards.',
      clients: '1M+',
      link: '/industries/infrastructure',
      bgColor: 'bg-[#ebeeee]',
      icon: (
        <img
          src={img2}
          alt="Construction"
          className="w-10 h-10 mt-1 flex-shrink-0"
        />
      ),
    },
    {
      title: 'Agro & AgriTech',
      description:
        'Helping agri-businesses connect with buyers and investors using digital storytelling and tools. Seasonal campaigns, product guides, marketplace setups.',
      clients: '1M+',
      link: '/industries/agritech',
      bgColor: 'bg-[#ebeeee]',
      icon: (
        <img
          src={img}
          alt="Agro Icon"
          className="w-10 h-10 mt-1 flex-shrink-0"
        />
      ),
      descMarginTop: 'mt-[55px]',
    },
    {
      title: 'Architects & Interior Designers',
      description:
        'Crafting elegant digital portfolios that reflect creative prowess. Interactive design galleries, project walkthroughs, and brand narratives.',
      clients: '1M+',
      link: '/industries/architecture',
      bgColor: 'bg-[#ebeeee]',
      icon: <FiFeather className="text-[#085c44] mt-1 flex-shrink-0" size={20} />,
      descMarginTop: 'mt-[38px]',
    },
    {
      title: 'SMEs & Startups',
      description:
        'Affordable, scalable, and growth-driven web and digital marketing solutions tailored for emerging businesses. Growth hacking strategies, branding kits, and digital mentoring.',
      clients: '1M+',
      link: '/industries/smes',
      bgColor: 'bg-[#ebeeee]',
      icon: <FiBriefcase className="text-[#085c44] mt-1 flex-shrink-0" size={20} />,
      descMarginTop: 'mt-[56px]',
    },
    {
      title: 'Electronics & Technology',
      description:
        'Highlighting product innovation with modern UI/UX and omnichannel campaigns. Product demo videos, landing pages, and PPC ads.',
      clients: '1M+',
      link: '/industries/technology',
      bgColor: 'bg-[#ebeeee]',
      icon: <FiCpu className="text-[#085c44] mt-1 flex-shrink-0" size={20} />,
      descMarginTop: 'mt-[39px]',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-[100px]">
        <div className="relative w-full h-[250px] sm:h-[300px] md:h-[350px] overflow-hidden">
          <img
            src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66ab3843b763597ab03cd1a2_pexels-karolina-grabowska-4475523.avif"
            alt="Industry background"
            className="absolute inset-0 w-full h-full object-cover animate-zoomSlow"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#085c4466]"></div>
          <div className="relative z-10 flex justify-center items-center h-full uppercase">
            <h1 className="text-white font-geist font-extrabold animate-zoomInText text-[40px] sm:text-[55px] md:text-[70px] leading-tight">
              Industries
            </h1>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-[130px] px-[15px] mx-auto">
        <header className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-[55px] font-bold mb-4 text-[#043c33]">
            Industries We Serve
          </h2>
          <p className="text-lg text-[#186750]">
            Providing tailored solutions across diverse industries to drive growth and innovation.
          </p>
        </header>

        {/* Feature Cards */}
        <div
          className="grid justify-center gap-8 max-w-7xl mx-auto"
          style={{ gridTemplateColumns: 'repeat(auto-fit, 393px)' }}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className={`p-6 rounded-3xl ${feature.bgColor} flex flex-col justify-between hover:bg-[#ecf86e] transition-colors duration-300`}
              style={{ width: '393px', height: '378px' }}
            >
              <div className="flex items-center gap-3 mb-4">
                {feature.icon}
                <a href={feature.link} className="">
                  <h3 className="text-2xl font-geist font-extrabold text-[#043c33]">
                    {feature.title}
                  </h3>
                </a>
              </div>

              <a href={feature.link} className="block hover:text-[#085c44] transition-colors">
                <p className={`text-[#186750] font-geist mb-4 ${feature.descMarginTop || ''}`}>
                  {feature.description}
                </p>
              </a>

              <div>
                <div className="w-full h-[1px] bg-[#cccc] my-4"></div>
                <a
                  href={feature.link}
                  className="inline-block bg-[#085c44] rounded-full p-3 transition"
                >
                  <img
                    src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66a8dfd1b0ab2e60140439cc_plus.svg"
                    alt="plus icon"
                    className="w-7 h-7 sm:w-6 sm:h-6"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Industry;
