import React, { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const Cards = () => {
  const sectionRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const data = [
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

  const NavArrow = ({ rotate = false }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="#043c33"
      viewBox="0 0 24 24"
      className={`w-9 h-9 ${rotate ? 'rotate-180' : ''}`}
    >
      <path d="M10.293 6.707a1 1 0 011.414 0L17 12l-5.293 5.293a1 1 0 01-1.414-1.414L14.586 12l-4.293-4.293a1 1 0 010-1.414z" />
    </svg>
  );

  return (
    <section
      ref={sectionRef}
      className={`bg-[#043c33] py-32 px-8 sm:px-12 md:px-20 mt-5 rounded-3xl relative transition-all duration-700 ease-out transform
        ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className="container mx-auto text-center lg:text-left">
        <h2 className="text-white text-4xl md:text-5xl font-geist font-bold max-w-xl leading-tight">
          Our Core<span className="text-[#ecf86e]"> Services</span>
        </h2>

        <div className="mt-12 relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            speed={3000} // slow smooth scroll speed
            autoplay={{
              delay: 0, // continuous
              disableOnInteraction: false,
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
          >
            {data.map((item, index) => (
              <SwiperSlide key={index}>
                <a
                  href={item.href}
                  className="group bg-[#085c44] p-6 rounded-3xl text-left hover:bg-[#ecf86e] transition duration-300 flex flex-col justify-between h-100 relative overflow-hidden"
                  onMouseEnter={() => swiperRef.current?.autoplay.stop()}
                  onMouseLeave={() => swiperRef.current?.autoplay.start()}
                >
                  <div className="relative z-10">
                    <h3 className="text-white text-4xl group-hover:text-[#043c33] font-geist font-bold mt-2">{item.title}</h3>
                  </div>

                  <img
                    src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66a37b6f798b3e57b4262847_arrow-right%20(1).svg"
                    alt="Arrow icon"
                    className="w-9 h-9 absolute bottom-6 left-6 z-10 transition-filter duration-300 group-hover:invert group-hover:brightness-125"
                  />

                  <img
                    src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66a37c55c23a26699735353a_Ellipse%20670.avif"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 opacity-0 transform -translate-x-3 -translate-y-19 duration-500 transition-transform group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
                    style={{ transformStyle: 'preserve-3d', zIndex: 0, transform: 'translateX(-46px) translateY(-53px)' }}
                  />
                </a>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="absolute inset-y-0 w-full z-10 pointer-events-none">
            <button
              ref={prevRef}
              className="absolute left-2 md:-left-6 top-1/2 -translate-y-1/2 pointer-events-auto bg-white rounded-full p-2 transition"
              aria-label="Previous"
            >
              <NavArrow rotate />
            </button>
            <button
              ref={nextRef}
              className="absolute right-2 md:-right-6 top-1/2 -translate-y-1/2 pointer-events-auto bg-white rounded-full p-2 transition"
              aria-label="Next"
            >
              <NavArrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cards;
