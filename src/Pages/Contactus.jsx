import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import ContactForm from '../components/Contactform'
import { motion } from 'framer-motion';

function Contactus() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    })
  }, [])

  return (
    <>
      <div className='pt-[100px]'>
        <div className="relative w-full h-[350px] overflow-hidden">
          {/* Image background */}
          <img
            src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66ab3843b763597ab03cd1a2_pexels-karolina-grabowska-4475523.avif"
            alt="Support Background"
            className="absolute inset-0 w-full h-full object-cover animate-zoomSlow"
            loading="lazy"
          />

          {/* Dark green overlay */}
          <div className="absolute inset-0 bg-[#085c4466]"></div>

          {/* Content container */}
          <div className="relative z-10 flex justify-center items-center h-full uppercase">
            <h1 className="text-white font-geist text-[70px] font-extrabold animate-zoomInText
            sm:text-[50px] md:text-[70px] lg:text-[70px]">
              Support
            </h1>
          </div>
        </div>
      </div>

      <section className="py-[130px] bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Text Content */}
            <motion.div
              className="flex-1"
              style={{ transformStyle: 'preserve-3d' }}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="mb-6">
                <h2 className="text-[#043c33] font-geist font-extrabold mb-4
                  text-[32px] sm:text-[40px] md:text-[50px]">
                  We're Here to Help
                </h2>
                <p className="text-[#085c44] font-geist max-w-full sm:max-w-[600px] md:max-w-[700px] text-[18px] sm:text-[20px] md:text-[24px] border-b-2 border-[#cccc] pb-4">
                  At Ugra, we value our customers and partners. Whether you have a question about our services, need assistance, or want to provide feedback, our team is here to assist you. Please choose the most convenient way to get in touch with us.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                <a href="mailto:work@trustly.com" className="text-white bg-[#043c33] py-[8px] px-[20px] rounded-3xl text-center hover:bg-[#ecf86e] hover:text-[#043c33]">
                  support@ugra.in
                </a>
                <a href="tel:+12124258617" className="text-white bg-[#043c33] py-[8px] px-[20px] rounded-3xl text-center hover:bg-[#ecf86e] hover:text-[#043c33]">
                  +91 040 45352790
                </a>
              </div>
            </motion.div>

            {/* Image */}
            <div className="flex-1" style={{ opacity: 1, transform: 'none', transformStyle: 'preserve-3d' }}>
              <img
                src="https://cdn.prod.website-files.com/66a1ffb90a9a7d95f6b2c522/66aba5e95ccc706d6ad9d859_tyler-franta-iusJ25iYu1c-unsplash.avif"
                alt="Contact Illustration"
                loading="lazy"
                className="w-full h-auto object-cover rounded-3xl shadow-lg"
                data-aos="zoom-in"
              />
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
    </>
  )
}

export default Contactus
