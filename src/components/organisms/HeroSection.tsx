"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <div className="relative w-full h-[70vh] bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 dark:from-indigo-900 dark:via-purple-800 dark:to-blue-900 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Ccircle cx=%2250%22 cy=%2250%22 r=%2240%22 fill=%22rgba(255,255,255,0.05)%22/%3E%3Cpolygon points=%2220,80 50,20 80,80%22 fill=%22rgba(255,255,255,0.03)%22/%3E%3C/svg%22) opacity-30 animate-pulse"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 drop-shadow-lg">
            [Your Name]
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-6 max-w-2xl mx-auto drop-shadow-md">
            Innovative [your role, e.g., Full-Stack Developer] | Building the Future with Code
          </p>
          <Button
            className="bg-white text-indigo-600 hover:bg-gray-200 px-8 py-4 text-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300"
            onClick={() => (window.location.href = "/projects")}
          >
            Discover My Portfolio
          </Button>
        </motion.div>
      </div>
    </div>
  );
}