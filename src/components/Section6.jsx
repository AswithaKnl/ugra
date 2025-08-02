import React, { useEffect, useRef } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import {
  FiHeart,
  FiZap,
  FiShoppingCart,
  FiHome,
  FiFeather,
  FiBriefcase,
  FiCpu,
} from 'react-icons/fi';
import { FaLeaf, FaPills } from 'react-icons/fa';
import react from 'react';
import img from '../assets/plan.png';
import img2 from '../assets/construction1.png';


function Section6() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });
  }, []);

  const features = [
    {
      title: 'Pharmaceuticals & Healthcare',
      description:
        'Empowering pharma companies and healthcare providers with compliant, informative, and responsive digital platforms. Patient education, telehealth integration, and SEO-optimized content.',
      link: '/industries/pharmaceuticals',
      bgColor: 'bg-[#ebeeee]',
      icon: <FaPills className="text-[#085C44] w-10 h-10" />,
    },
    {
      title: 'Electrical, Transformers & Power',
      description:
        'Showcasing industrial capability through robust B2B websites and content-rich portfolios. Engineering case studies, lead-gen strategies, and product catalogs.',
      link: '/industries/electrical',
      bgColor: 'bg-[#ebeeee]',
      icon: <FiZap className="text-[#085c44]" />,
    },
    {
      title: 'E-commerce & Retail',
      description:
        'Custom e-commerce solutions that boost conversions and simplify customer journeys. Cart optimization, influencer campaigns, and payment gateway integration.',
      link: '/industries/e-commerce',
      bgColor: 'bg-[#ebeeee]',
      icon: <FiShoppingCart className="text-[#085c44]" />,
    },
    {
      title: 'Infrastructure & Construction',
      description:
        'Digitalizing blueprints and projects with visually appealing and functionality-driven websites. Project portfolios, RERA compliance, investor dashboards.',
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
      link: '/industries/agritech',
      bgColor: 'bg-[#ebeeee]',
      icon: (
        <img
          src={img}
          alt="Agro Icon"
          className="w-10 h-10 mt-1 flex-shrink-0"
        />
      ),
    },
    {
      title: 'Architects & Interior Designers',
      description:
        'Crafting elegant digital portfolios that reflect creative prowess. Interactive design galleries, project walkthroughs, and brand narratives.',
      link: '/industries/architecture',
      bgColor: 'bg-[#ebeeee]',
      icon: <FiFeather className="text-[#085c44]" />,
    },
    {
      title: 'SMEs & Startups',
      description:
        'Affordable, scalable, and growth-driven web and digital marketing solutions tailored for emerging businesses. Growth hacking strategies, branding kits, and digital mentoring.',
      link: '/industries/smes',
      bgColor: 'bg-[#ebeeee]',
      icon: <FiBriefcase className="text-[#085c44]" />,
    },
    {
      title: 'Electronics & Technology',
      description:
        'Highlighting product innovation with modern UI/UX and omnichannel campaigns. Product demo videos, landing pages, and PPC ads.',
      link: '/industries/technology',
      bgColor: 'bg-[#ebeeee]',
      icon: <FiCpu className="text-[#085c44]" />,
    },
  ];

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  const NavArrowLeft = () => (
    <div className="bg-white p-2 rounded-full shadow hover:bg-[#085c44] transition">
      <FiChevronLeft className="text-[#043c33] hover:text-white" size={24} />
    </div>
  );

  const NavArrowRight = () => (
    <div className="bg-white p-2 rounded-full shadow hover:bg-[#085c44] transition">
      <FiChevronRight className="text-[#043c33] hover:text-white" size={24} />
    </div>
  );

  return (
    <section className="py-[130px]">
      <div className="max-w-7xl mx-auto px-[15px]">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl sm:text-4xl md:text-[50px] font-geist font-extrabold mb-4 text-[#043c33]"
          >
            Industries We Serve
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-lg md:text-[24px] text-[#085c44]"
          >
            Providing tailored solutions across diverse industries to drive growth and innovation.
          </p>
        </div>

        {/* Carousel Features */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={16}
            slidesPerView={1}
            loop={true}
            speed={3000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            breakpoints={{
              640: { slidesPerView: 1, spaceBetween: 16 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
          >
            {features.map((feature, index) => (
              <SwiperSlide key={index} className="px-3 flex justify-center">
                <div
                  className={`${feature.bgColor} rounded-3xl p-6 flex flex-col justify-between hover:bg-[#ecf86e] transition-colors duration-300 w-full max-w-[393px] h-[378px]`}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  {/* Title with Icon */}
                  <a
                    href={feature.link}
                    className="flex items-center gap-3 text-[#043c33] font-geist text-[24px] font-extrabold mb-4 hover:text-[#085c44]"
                  >
                    <span className="flex items-center justify-center">
                      {React.cloneElement(feature.icon, { size: 28 })}
                    </span>
                    <span className="leading-none">{feature.title}</span>
                  </a>

                  {/* Description and Action */}
                  <div className="flex-1 flex flex-col justify-between mt-[35px]">
                    <a href={feature.link} className="hover:text-[#085c44]">
                      <p className="text-[#085c44] text-[18px] sm:text-base mb-6">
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
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Optional Navigation Buttons */}
          {/* 
          <button
            ref={prevRef}
            aria-label="Previous"
            className="absolute top-1/2 left-2 sm:left-[-20px] z-20 -translate-y-1/2 pointer-events-auto"
          >
            <NavArrowLeft />
          </button>
          <button
            ref={nextRef}
            aria-label="Next"
            className="absolute top-1/2 right-2 sm:right-[-20px] z-20 -translate-y-1/2 pointer-events-auto"
          >
            <NavArrowRight />
          </button>
          */}
        </div>
      </div>
    </section>
  );
}

export default Section6;
