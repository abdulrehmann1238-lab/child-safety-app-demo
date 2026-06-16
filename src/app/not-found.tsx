"use client";

import { motion } from "framer-motion";
import { Compass, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center p-6 text-center font-sans">
      
      {/* 404 card container */}
      <div className="max-w-md w-full bg-white border border-sage-light/20 p-8 rounded-3xl shadow-xl space-y-6 flex flex-col items-center">
        
        {/* Animated Compass Icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          whileHover={{ scale: 1.1, rotate: [0, -45, 45, 0] }}
          className="w-20 h-20 rounded-full bg-sage-light flex items-center justify-center text-sage cursor-pointer shadow-md"
        >
          <Compass className="w-10 h-10" strokeWidth={1.5} />
        </motion.div>

        {/* Text */}
        <div className="space-y-2">
          <span className="text-4xs font-bold uppercase tracking-widest text-coral bg-coral-light px-2.5 py-0.5 rounded-full">
            Boundary Alert
          </span>
          <h1 className="text-2xl font-display font-bold text-sage-dark mt-2">
            Lost Your Safe Route?
          </h1>
          <p className="text-xs text-sage-dark/75 leading-relaxed font-medium">
            It looks like this page has drifted outside the verified boundaries of our platform. Let's guide you back home.
          </p>
        </div>

        {/* Action Button */}
        <Link
          href="/"
          className="px-6 py-3 bg-sage hover:bg-sage-dark text-white rounded-full text-xs font-semibold shadow-md flex items-center space-x-2 transition-all hover:scale-102 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Safe Zone</span>
        </Link>

      </div>

      <div className="text-[10px] text-sage-dark/50 mt-6 font-medium">
        Trust Buddy Safety Net Gateway
      </div>

    </div>
  );
}
