import React from 'react';
import List from '../data/list.json';
import Cards from './cards';
import { useNavigate } from "react-router-dom"; // ✅ import this
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const Products = () => {
  const navigate = useNavigate(); // ✅ initialize navigate

  return (
    <section className="w-full bg-gradient-to-br from-white via-blue-50 to-indigo-50 py-16">
      <div className="max-w-screen-2xl container mx-auto px-6 md:px-12 ">
        
        {/* HEADER SECTION */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6"
        >
          <h1 className="pt-10 text-3xl md:text-5xl font-extrabold text-slate-900">
            We’re delighted to have you{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              here!
            </span>{" "}
            :)
          </h1>

          <p className="text-slate-700 text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
            At{" "}
            <span className="font-semibold text-blue-600">MR Technologies</span>
            , we provide professional digital and tech services designed to help
            your business grow online. From{" "}
            <span className="font-medium">modern website development</span> and{" "}
            <span className="font-medium">mobile app development (Flutter)</span>{" "}
            to <span className="font-medium">MERN/MEAN web apps</span>,{" "}
            <span className="font-medium">SEO</span>,{" "}
            <span className="font-medium">branding</span>, and{" "}
            <span className="font-medium">digital marketing</span> — we
            transform your ideas into impactful digital experiences.
          </p>

          {/* ✅ BACK BUTTON */}
          <motion.button
            onClick={() => navigate("/")} // ✅ redirects to home
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-3 rounded-lg shadow-md hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
          >
            <ArrowLeft size={18} />
            Back
          </motion.button>
        </motion.div>

        {/* GRID SECTION */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {List.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Cards item={item} />
            </motion.div>
          ))}
        </motion.div>

        {/* FOOTER TEXT */}
        <div className="mt-12 text-center text-slate-500 text-sm">
          Explore our services below and find the perfect solution tailored to
          your business needs.
        </div>
      </div>
    </section>
  );
};

export default Products;
