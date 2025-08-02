import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimationFrame } from 'framer-motion';
import imgs41 from '../assets/imgs41.avif';
import imgs42 from '../assets/imgs42.avif';
import imgs43 from '../assets/imgs43.avif';
import people from '../assets/post.png';
import overlay from '../assets/overlay.avif';
import money from '../assets/money.avif';
import icon from '../assets/icon.svg';
import Lottie from 'lottie-react';
import cashbackAnimation from '../assets/cashbackAnimation.json';
import number from '../assets/100.avif';
import img from '../assets/Nova.png';
import img2 from '../assets/Artboard 2.png';
import img3 from '../assets/Artboard 3.png';
import img4 from '../assets/Artboard 4.png';
import img5 from '../assets/Artboard 5.png';
import img6 from '../assets/Artboard 6.png';
import img7 from '../assets/Artboard 7.png';
import img8 from '../assets/Artboard 8.png';
import img9 from '../assets/Artboard 9.png';
import img10 from '../assets/Artboard 10.png';
import img11 from '../assets/Artboard 11.png';
import img12 from '../assets/Artboard 12.png';
import img13 from '../assets/Artboard 13.png';
import img14 from '../assets/Artboard 14.png';
import { FiCheckCircle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

function useFadeUpOnScroll() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Marquee({ children, speed = 50 }) {
  const x = useRef(0);
  const containerRef = useRef(null);

  useAnimationFrame((t, delta) => {
    if (containerRef.current) {
      x.current -= (speed * delta) / 1000;
      containerRef.current.style.transform = `translateX(${x.current}px)`;

      const width = containerRef.current.scrollWidth / 2;
      if (Math.abs(x.current) >= width) {
        x.current = 0;
      }
    }
  });
  
  return (
    <div className="overflow-hidden w-full">
      <div ref={containerRef} className="flex w-max">
        {children}
        {children}
      </div>
    </div>
  );
}

function CardSetupSection() {
   const [progress, setProgress] = useState(0);
  const [fadeRef, fadeVisible] = useFadeUpOnScroll();
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/services/payment&smsgatewayintegration');
  };
  useEffect(() => {
    if (!fadeVisible) return;

    let current = 0;
    const interval = setInterval(() => {
      current += 2;
      setProgress(current);
      if (current >= 100) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, [fadeVisible]);

  const logos = [
    img, img2, img3, img4, img5, img6, img7,
    img8, img9, img10, img11, img12, img13, img14
  ];

  return (
    <>
      <style>{`
        .fade-up {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .fade-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <section
        ref={fadeRef}
        className={`container mx-auto px-4 pb-[130px] py-10 fade-up ${fadeVisible ? 'visible' : ''}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">

          {/* Block A */}
          <div className="hidden sm:flex col-span-1 lg:col-span-3 bg-[#EBEEEE] px-10 py-8 rounded-3xl min-h-[420px] items-center justify-center relative">
                    <img
                      src={imgs43}
                      alt="Backside of card"
                      className="absolute z-0"
                      style={{
                        width: 'auto',
                        maxWidth: '40%',
                        animation: 'slideRightLeftOffset 4s ease-in-out infinite',
                      }}
                    />
                    <img
                      src={imgs42}
                      alt="Backside of card"
                      className="absolute z-0"
                      style={{
                        width: 'auto',
                        maxWidth: '45%',
                        animation: 'slideRightLeftOffset2 4s ease-in-out infinite',
                      }}
                    />
                    <img
                      src={imgs41}
                      alt="Front of card"
                      className="relative z-10 -left-14"
                      style={{ width: 'auto', maxWidth: '60%' }}
                    />
                  </div>

          {/* Block B */}
         <div
            onClick={handleClick}
            className="col-span-1 lg:col-span-3 bg-[#ECF86E] px-6 py-8 text-start rounded-3xl flex flex-col cursor-pointer hover:scale-[1.01] transition-transform duration-300"
          >
            <h1 className="text-[#043c33] font-geist font-bold text-[30px] md:text-[50px] xl:text-[70px] leading-tight">
              Payment Gateway
            </h1>
            <p className="text-[#085c44] font-geist text-[20px] md:text-[25px] mb-auto">
              Let’s finish your card setup!
            </p>

            <div className="mt-10" />

            <p className="font-bold font-geist text-[#043c33] mb-2 text-[18px] md:text-[40px]">
              {progress}%
            </p>

            <div className="w-full bg-[#bfd866] rounded-full h-6 overflow-hidden">
              <div
                className="bg-[#043c33] h-full rounded-full transition-all duration-500 ease-in-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Block C */}
          <div className="col-span-1 lg:col-span-3 bg-[#043c33] p-6 rounded-3xl text-white relative overflow-hidden">
            <img
              src={overlay}
              alt=""
              className="absolute top-0 right-0 h-[60%] sm:h-[80%] opacity-20 pointer-events-none z-0"
            />
            <div className="relative z-10">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-geist font-bold leading-snug">
                We pride ourselves on collaborating with a network of esteemed partners who share our commitment to excellence.
              </h1>
              <div className="flex items-center gap-3 mt-8 sm:mt-20">
                <img src={people} alt="people icon" className="h-8 sm:h-12" />
                <p className="text-[#ECF86E] text-base sm:text-lg font-geist font-semibold">
                  10k+ <span className="text-white font-normal">people trusted our services</span>
                </p>
              </div>
            </div>
          </div>

          {/* Block D */}
          <div className="col-span-1 lg:col-span-2 relative rounded-3xl overflow-hidden flex justify-center items-center">
            <img
              src={money}
              alt="money"
              className="absolute inset-0 w-full h-full object-cover z-0 rounded-3xl"
            />
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/60 via-transparent to-transparent rounded-3xl"></div>
            <div className="relative z-10 p-4 text-white space-y-3 flex flex-col items-center">
              {['Fast.', 'Secure.', 'Simple.'].map((text) => (
                <div
                  key={text}
                  className="flex items-center justify-center gap-2 text-[#043c33] font-geist bg-white rounded-full px-4 py-1"
                >
                  <img src={icon} alt="icon" className="w-4 h-4 object-contain" />
                  <span className="font-bold text-base sm:text-xl">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Block E */}
          <div className="col-span-1 lg:col-span-1 bg-[#043c33] p-6 rounded-3xl flex flex-col justify-center">
            <div className="w-full">
              <Lottie animationData={cashbackAnimation} loop autoplay className="w-full h-48" />
              <div className="text-white mt-4 text-base leading-relaxed">
                Experience peace of mind with a secure payment gateway that protects your data and ensures every transaction is safe.
              </div>
            </div>
          </div>

          {/* Block F - Logos with Marquee */}
          <div className="col-span-1 lg:col-span-6 bg-[#ebeeee] p-6 sm:p-[50px] rounded-3xl text-[#043c33] relative">
            <h1 className="font-extrabold font-geist text-3xl sm:text-4xl md:text-5xl max-w-full sm:max-w-[60%] md:max-w-[40%] leading-tight">
              We helped more than 100 online journeys
            </h1>

            <div className="mt-16">
              <Marquee speed={100}>
                {logos.map((logo, idx) => (
                  <div key={idx} className="flex-shrink-0 mx-6">
                    <img src={logo} alt={`Logo ${idx}`} className="h-12 object-contain" />
                  </div>
                ))}
              </Marquee>
            </div>

            <div className="absolute -bottom-4 -right-4 p-4">
              <img src={number} alt="100+" className="w-16 sm:w-auto" />
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default CardSetupSection;
