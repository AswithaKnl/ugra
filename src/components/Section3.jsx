import React, { useRef, useEffect, useState } from 'react';
import icon from '../assets/icon.svg';
import imgs32 from '../assets/imgs32.avif';
import imgs31 from '../assets/imgs31.avif';

function Section3() {
  const textRef = useRef(null);
  const imageRef = useRef(null);
  const [showText, setShowText] = useState(false);
  const [showImage, setShowImage] = useState(false);

  useEffect(() => {
    const observerText = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowText(true);
          observerText.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    const observerImage = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowImage(true);
          observerImage.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (textRef.current) observerText.observe(textRef.current);
    if (imageRef.current) observerImage.observe(imageRef.current);

    return () => {
      observerText.disconnect();
      observerImage.disconnect();
    };
  }, []);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center gap-8 mb-10">
      {/* Left Text Section */}
      <div
        ref={textRef}
        className={`w-full lg:w-1/2 text-center lg:text-start transform transition-all duration-700 ease-out
          ${showText ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}
        `}
      >
        <h1 className="text-3xl sm:text-4xl lg:text-[50px] text-[#043c33] font-geist font-extrabold inline">
          Trustly is deeply{' '}
        </h1>
        <span className="text-3xl sm:text-4xl lg:text-[50px] text-[#085c44] font-geist font-bold inline">
          invested in our customers.
        </span>

        <p className="mt-4 text-lg sm:text-xl lg:text-1.5xl text-[#337864] max-w-2xl font-geist font-normal">
          Our commitment to transparency means you can trust us to provide clear communication and honest practices with no hidden fees.
        </p>
      


        <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-base sm:text-sm font-geist font-semibold">
          {[
            'Innovative Banking Solutions',
            'Transparent Practices',
            'Community Commitment',
          ].map((label, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 bg-[#ecf86e] rounded-full px-5 py-2"
            >
              <span className="block w-4 h-4">
                <img src={icon} alt="icon" className="w-full h-full object-contain" />
              </span>
              <span className="text-[#186144]">{label}</span>
            </div>
          ))}
        </div>


        <div className="inline-block overflow-hidden rounded-md mt-8">
          <a
            href="/support"
            className="relative block h-12 w-48 bg-[#085c44] text-white font-geist font-semibold group overflow-hidden"
          >
            <div className="absolute inset-0 transition-transform duration-300 transform group-hover:-translate-y-12">
              <div className="h-12 flex items-center justify-center">Get started now</div>
              <div className="h-12 flex items-center justify-center">Get started now</div>
            </div>
          </a>
        </div>
      </div>

      {/* Right Image Section */}
     <div
  ref={imageRef}
  className={`w-full bg-[#ecf86e] rounded-3xl relative overflow-hidden lg:w-[50%] flex justify-center transition-all duration-700 ease-out
    ${showImage ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}
  `}
>

        {/* Background Image */}
        <img
          src={imgs31}
          alt="Background Illustration"
          className="absolute lg:-top-36 md:-top-6 -top-20 left-0 w-full p-8 h-full object-contain z-0"
        />
        {/* Foreground Image */}
        <img
          src={imgs32}
          alt="Illustration"
          className="relative w-full max-w-md sm:max-w-lg lg:max-w-full h-auto object-contain z-10"
        />
      </div>
    </div>
  );
}

export default Section3;
