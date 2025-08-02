import React, { useRef, useEffect, useState } from 'react';
import arrow from '../assets/arrow.svg';

function Section1() {
  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect(); // run once
        }
      },
      {
        threshold: 0.3, // 30% visible
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-[40px] sm:py-[60px] md:py-[100px]" ref={sectionRef}>

      <div className="container mx-auto px-4">
        <div
          className={`text-center transform transition-all duration-700 ease-out ${
            animate ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        >
          <div className="flex flex-col items-center text-center px-4 sm:px-8 md:px-12 py-6 space-y-6">
  {/* Heading */}
  <div className="text-[28px] sm:text-[28px] md:text-[90px] lg:text-[110px] font-geist font-extrabold text-[#043c33] leading-normal mb-0">
    Your trusted&nbsp;partner in
  </div>

  {/* Financial + Arrow + Growth Row */}
  <div className="flex flex-nowrap justify-center items-center gap-4 overflow-x-auto">
  <div className="underline decoration-2 underline-offset-4 text-[#085c44] font-geist font-extrabold text-3xl sm:text-5xl md:text-[70px] lg:text-[85px]">
    digital
  </div>

  <a
    href="/compare"
    className="group flex bg-[#ecf86e] text-primary-dark rounded-full justify-center items-center w-[70px] h-[70px] sm:w-[100px] sm:h-[100px] lg:w-[125px] lg:h-[125px] transition-all duration-300 hover:bg-[#ebeeee]"
  >
    <img
      src={arrow} // Make sure this image is imported or defined above
      alt="arrow right"
      loading="lazy"
      className="sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-14 lg:h-14 transition-transform duration-300 group-hover:rotate-180"
    />
  </a>

  <div className="underline decoration-2 underline-offset-4 text-[#085c44] font-bold text-3xl sm:text-5xl md:text-[70px] lg:text-[85px]">
    growth
  </div>
</div>


  {/* Subtext */}
  <p className="mt-4 text-[#2a725e] text-[20px] sm:text-lg md:text-xl max-w-[900px] mx-auto font-geist">
    Our user-friendly platform leverages the latest technology, making banking seamless and efficient.
  </p>
</div>
        </div>
      </div>
    </section>
  );
}

export default Section1;
