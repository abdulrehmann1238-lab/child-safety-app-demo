"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const messages = [
  "Safety starts with connection.",
  "No child should feel alone.",
  "Trusted help. One tap away.",
  "Trust Buddy",
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [step, setStep] = useState(0);
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    // Show skip button after 2.5 seconds
    const skipTimer = setTimeout(() => setShowSkip(true), 2500);

    // Sequence of messages
    const timers: NodeJS.Timeout[] = [];
    
    // Step 0: Message 1 (0s - 2.2s)
    // Step 1: Message 2 (2.2s - 4.4s)
    // Step 2: Message 3 (4.4s - 6.6s)
    // Step 3: Logo Reveal (6.6s - 9.0s)
    // Step 4: Finish (9.0s)
    
    timers.push(setTimeout(() => setStep(1), 2200));
    timers.push(setTimeout(() => setStep(2), 4400));
    timers.push(setTimeout(() => setStep(3), 6600));
    timers.push(setTimeout(() => {
      setStep(4);
      setTimeout(onComplete, 800); // Allow fadeout animation to complete
    }, 9200));

    return () => {
      clearTimeout(skipTimer);
      timers.forEach(clearTimeout);
    };
  }, [onComplete]);

  // Floating background elements
  const bubbles = [
    { size: 300, color: "rgba(94, 140, 113, 0.04)", x: "10%", y: "20%", duration: 25 },
    { size: 400, color: "rgba(90, 158, 201, 0.05)", x: "70%", y: "15%", duration: 30 },
    { size: 250, color: "rgba(227, 123, 105, 0.03)", x: "30%", y: "70%", duration: 22 },
    { size: 350, color: "rgba(75, 144, 143, 0.04)", x: "80%", y: "60%", duration: 28 },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream overflow-hidden"
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
    >
      {/* Floating Ambient Circles */}
      {bubbles.map((bubble, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl pointer-events-none"
          style={{
            width: bubble.size,
            height: bubble.size,
            backgroundColor: bubble.color,
            left: bubble.x,
            top: bubble.y,
          }}
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -40, 30, 0],
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Cinematic Logo and Text Sequence */}
      <div className="relative z-10 text-center px-6 max-w-2xl w-full flex flex-col items-center justify-center min-h-[300px]">
        <AnimatePresence mode="wait">
          {step < 3 ? (
            <motion.h1
              key={`msg-${step}`}
              initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-3xl md:text-4xl font-display font-light text-sage-dark tracking-wide leading-relaxed"
            >
              {messages[step]}
            </motion.h1>
          ) : step === 3 ? (
            <motion.div
              key="logo-reveal"
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Logo SVG Icon */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  delay: 0.2,
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
                className="w-24 h-24 mb-6 rounded-3xl bg-white shadow-xl flex items-center justify-center relative overflow-hidden"
              >
                {/* Glow behind logo */}
                <div className="absolute inset-0 bg-gradient-to-tr from-sage-light via-sky-light to-coral-light opacity-50" />
                
                {/* Heart Shield SVG */}
                <svg
                  className="w-12 h-12 text-sage relative z-10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M12 14.5c1.5-1.5 3-2.5 3-3.8 0-1.2-1-1.7-1.5-1.7s-1.5.8-1.5.8-.8-.8-1.5-.8-1.5.5-1.5 1.7c0 1.3 1.5 2.3 3 3.8z" />
                </svg>
              </motion.div>

              {/* Title */}
              <motion.h2
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-4xl md:text-5xl font-display font-semibold tracking-tight text-sage-dark mb-2"
              >
                Trust Buddy
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="text-sm uppercase tracking-widest font-sans font-medium text-sage-dark/80"
              >
                Child Safety Ecosystem
              </motion.p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Skip Button */}
      <AnimatePresence>
        {showSkip && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.5, y: 0 }}
            exit={{ opacity: 0 }}
            whileHover={{ opacity: 1, scale: 1.02 }}
            onClick={onComplete}
            className="absolute bottom-10 right-10 px-5 py-2.5 rounded-full border border-sage/20 text-xs font-sans tracking-wider font-semibold text-sage-dark bg-white/40 backdrop-blur-md cursor-pointer hover:shadow-md hover:bg-white/80 transition-all duration-300"
          >
            Skip Intro
          </motion.button>
        )}
      </AnimatePresence>

      {/* Subtle indicator */}
      <div className="absolute bottom-10 left-10 flex items-center space-x-2">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-all duration-500 ${
              step === i ? "w-6 bg-sage" : "w-1 bg-sage/20"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}
