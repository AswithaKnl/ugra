import React from 'react';
import { motion } from 'framer-motion';
import Cards from './cards';
import img from '../assets/imgg.jpg';
import img2 from '../assets/imgg1.jpg';
import img3 from '../assets/imgg2.jpg';

function Section2() {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-center"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <img
          src={img}
          alt="img1"
          className="hidden sm:block w-full h-[200px] sm:h-[200px] md:h-[450px] object-cover rounded-3xl"
        />
        <img
          src={img2}
          alt="img2"
          className="hidden sm:block w-full h-[200px] sm:h-[200px] md:h-[450px] object-cover rounded-3xl"
        />
        <img
          src={img3}
          alt="img3"
          className="hidden sm:block w-full h-[200px] sm:h-[200px] md:h-[450px] object-cover rounded-3xl"
        />
      </motion.div>

      <Cards />
    </div>
  );
}

export default Section2;
