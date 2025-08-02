import React, { useEffect, useState } from 'react';
import icon from '../assets/icon.svg';
import img1 from '../assets/img1.avif';

function Section() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) return; // basic validation

    setLoading(true);

    // Simulate async submission delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setEmail(''); // clear input after submit
    }, 2000);
  };

  return (
    <div className="container mx-auto px-4 pt-[110px]">
      <div className="flex flex-col md:flex-row justify-between gap-6 relative">

        {/* Left Section */}
        <div
          className="bg-[#ecf86e] md:w-1/2 flex flex-col justify-center items-center rounded-3xl px-8 py-6 md:px-20 md:py-10"
          style={{
            transform: isLoaded ? 'translate(0, 0)' : 'translate(50%, 20px)',
            transition: 'transform 0.8s ease-out',
            position: 'relative',
            zIndex: 20,
          }}
        >
          <div className="inline-flex items-center gap-1.5 bg-white rounded-full px-5 py-1.5 text-base font-medium leading-tight">
            <span className="block w-4 h-4">
              <img src={icon} alt="icon" className="w-full h-full object-contain" />
            </span>
            <span className="flex items-center font-geist text-[#186144]">
              Software Innovation Redefined
            </span>
          </div>

          <h1 className="text-[#023929] uppercase font-geist font-extrabold leading-tight tracking-tight mt-5 mb-6 text-3xl md:text-5xl xl:text-6xl max-w-xl text-center">
            Your Brand <br /> Our Mission
          </h1>

          <p className="max-w-md text-base leading-relaxed mt-0 mb-2 text-[#27714a] text-center font-geist">
            We are a rapidly growing web design company with extensive experience collaborating with renowned brands across diverse industry sectors.
          </p>

          {/* Form or Thank You Message */}
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-md mx-auto p-6"
              aria-label="Email Form"
            >
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={256}
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 font-medium font-geist bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#043c33] placeholder:text-[#043c33] w-full transition"
                  disabled={loading}
                />

                {/* Button switches to text or disabled during loading */}
                {loading ? (
                  <div className="px-5 py-3 bg-transparent text-[#043c33] border border-[#043c33] rounded-md w-full sm:w-auto text-center select-none">
                    Please wait...
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="px-5 py-3 bg-[#043c33] text-white font-semibold rounded-md transition duration-150 whitespace-nowrap border border-transparent hover:bg-[#ecf86e] hover:text-[#043c33] hover:border-[#043c33] w-full sm:w-auto"
                  >
                    Get started now
                  </button>
                )}
              </div>
            </form>
          ) : (
            <p className="mt-4 text-[#043c33] font-medium text-center uppercase text-lg">
              Thank you! Your submission has been received!
            </p>
          )}

          {/* Trusted People Section */}
          <div className="flex items-center space-x-2 text-white font-semibold dark:text-gray-100 mt-6">
            <img
              src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/6864f20b312e9a06c066767c_trusted%20people.png"
              loading="lazy"
              alt="Trusted people"
              className="w-30 h-auto"
            />
            <div>
              <span className="text-[#043c33] font-geist font-bold text-xl">10K+</span>{' '}
              <span className="text-[#085c44] font-geist font-bold text-[18px] leading-tight">
                people trusted <br /> our services
              </span>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div
          className="bg-[#085c44] md:w-1/2 rounded-3xl flex justify-center items-center md:px-[50px] relative overflow-hidden"
          style={{
            transform: isLoaded ? 'translate(0, 0)' : 'translate(-50%, -20px)',
            transition: 'transform 0.8s ease-out',
            zIndex: 10,
          }}
        >
          {/* Floating Labels */}
          <div
            className={`absolute top-44 left-0 m-4 ml-[30px] text-[26px] font-semibold z-30 transform transition-all duration-700 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <div className="flex items-center bg-white rounded-3xl py-[6px] px-[20px] text-[#085c44] text-2xl">
              <span className="block w-4 h-4 mr-2">
                <img src={icon} alt="icon" className="w-full h-full object-contain" />
              </span>
              Fast.
            </div>
          </div>

          <div
            className={`absolute bottom-[400px] right-0 m-4 text-[26px] font-semibold z-30 transform transition-all duration-700 ease-out delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <div className="flex items-center bg-white rounded-3xl py-[6px] px-[20px] text-[#085c44] text-2xl">
              <span className="block w-4 h-4 mr-2">
                <img src={icon} alt="icon" className="w-full h-full object-contain" />
              </span>
              Secure.
            </div>
          </div>

          <div
            className={`absolute bottom-48 left-14 m-4 text-[26px] font-semibold z-30 transform transition-all duration-700 ease-out delay-400 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <div className="flex items-center bg-white rounded-3xl py-[6px] px-[20px] text-[#085c44] text-2xl">
              <span className="block w-4 h-4 mr-2">
                <img src={icon} alt="icon" className="w-full h-full object-contain" />
              </span>
              Simple.
            </div>
          </div>

          {/* Right Image */}
          <img src={img1} alt="img" className="max-w-full h-auto rounded-2xl z-10" />
        </div>
      </div>
    </div>
  );
}

export default Section;
