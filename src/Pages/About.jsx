import React from 'react';
import BenefitsSection from '../components/BenefitsSection';
import Teamsection from '../components/Teamsection';
import { motion } from 'framer-motion';
import img from '../assets/aboutbg.avif';

function About() {
  return (
    <>
      <div className="pt-[100px]">
        <section className="relative overflow-hidden py-12 sm:py-16 md:py-20 xl:py-[120px] min-h-[300px] sm:min-h-[450px] xl:min-h-[600px]">
          <div className="absolute inset-0 h-full w-full">
            <motion.img
              src= {img}
              alt="Nature Background"
              initial={{ scale: 1 }}
              whileInView={{ scale: 1.1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 10, ease: "easeInOut" }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#085c4466]"></div>
          </div>

          {/* Content container */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 max-w-full sm:max-w-xl md:max-w-3xl xl:max-w-4xl mx-auto lg:ml-[190px] px-6 sm:px-4 flex flex-col items-start"
          >
            <h1 className="text-white font-black capitalize tracking-tight leading-tight mt-6 mb-6 max-w-full">
              <div className="text-2xl sm:text-4xl md:text-5xl xl:text-7xl">Your Vision</div>
              <div className="text-2xl sm:text-4xl md:text-5xl xl:text-7xl text-[#ecf86e] underline">
                Our Digital Execution
              </div>
            </h1>

            <p className="text-white text-base sm:text-lg max-w-full sm:max-w-xl md:max-w-2xl mb-6">
              We don’t just build websites - we create digital ecosystems that enable growth, engagement, and excellence.
            </p>

            {/* Email form */}
            <form className="w-full max-w-md flex flex-col sm:flex-row gap-3 items-center" method="GET">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full sm:flex-1 px-6 py-3 bg-[#f3f4f6] font-geist rounded-md placeholder-[#043c40] font-bold text-sm sm:text-base"
                required
              />
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#ecf86e] hover:text-white text-[#043c33] px-6 py-3 rounded-md font-medium text-sm sm:text-base hover:bg-[#043c40] transition"
              >
                Get started now
              </button>
            </form>

          </motion.div>
        </section>
      </div>

      <div>
        <BenefitsSection />
        <Teamsection />
      </div>
    </>
  );
}

export default About;
