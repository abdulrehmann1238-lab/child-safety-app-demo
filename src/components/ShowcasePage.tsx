"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, ArrowUpRight, Compass, Sparkles } from "lucide-react";
import Link from "next/link";

interface ShowcasePageProps {
  title: string;
  subtitle: string;
  category: string;
  icon?: ReactNode;
  children: ReactNode;
  heroActions?: ReactNode;
}

export default function ShowcasePage({
  title,
  subtitle,
  category,
  icon,
  children,
  heroActions,
}: ShowcasePageProps) {
  return (
    <div className="min-h-screen bg-cream flex flex-col font-sans relative overflow-x-hidden">
      {/* Background Blobs */}
      <div className="absolute top-10 left-1/10 w-72 h-72 rounded-full bg-sage-light/10 blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-1/10 w-96 h-96 rounded-full bg-sky-light/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-1/3 w-80 h-80 rounded-full bg-coral-light/5 blur-3xl pointer-events-none" />

      {/* Sticky Premium Header */}
      <header className="sticky top-0 z-40 bg-cream/80 backdrop-blur-md border-b border-sage-light/20 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2.5 hover:opacity-90 transition-all">
            <div className="w-8 h-8 rounded-xl bg-sage flex items-center justify-center text-white shadow-xs">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="font-display font-bold text-lg text-sage-dark tracking-tight">Trust Buddy</span>
          </Link>

          {/* Quick links */}
          <nav className="hidden md:flex items-center space-x-6 text-2xs font-bold uppercase tracking-wider text-sage-dark/70">
            <Link href="/about" className="hover:text-sage transition-colors">About</Link>
            <Link href="/features" className="hover:text-sage transition-colors">Features</Link>
            <Link href="/subscription-plans" className="hover:text-sage transition-colors">Plans</Link>
            <Link href="/coppa" className="hover:text-sage transition-colors">COPPA</Link>
            <Link href="/admin" className="hover:text-sage transition-colors flex items-center gap-0.5">
              <span>Parent Portal</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </nav>

          <Link
            href="/"
            className="px-4 py-2 border border-sage/20 text-sage hover:bg-sage-light/10 rounded-full text-2xs font-semibold cursor-pointer shadow-xs transition-all flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Back Home</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-10 px-6 max-w-6xl w-full mx-auto z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4 text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-sage-light text-sage text-3xs font-bold uppercase tracking-widest">
            {icon || <Sparkles className="w-3 h-3" />}
            <span>{category}</span>
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-sage-dark leading-tight text-balance">
            {title}
          </h1>
          <p className="text-xs md:text-sm lg:text-base text-sage-dark/70 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>

          {heroActions && (
            <div className="flex justify-center items-center gap-3 pt-2">
              {heroActions}
            </div>
          )}
        </motion.div>
      </section>

      {/* Divider Line */}
      <div className="max-w-6xl w-full mx-auto px-6">
        <div className="h-px bg-sage-light/25 w-full" />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {children}
        </motion.div>
      </main>

      {/* Quick Showcase Footer */}
      <footer className="bg-white/50 border-t border-sage-light/20 px-6 py-8 text-center text-3xs text-sage-dark/60">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded-lg bg-sage flex items-center justify-center text-white">
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="font-display font-bold text-xs text-sage-dark">Trust Buddy</span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sage-dark/65 font-medium">
            <Link href="/about" className="hover:text-sage">About</Link>
            <Link href="/features" className="hover:text-sage">Features</Link>
            <Link href="/coppa" className="hover:text-sage">COPPA Compliance</Link>
            <Link href="/privacy" className="hover:text-sage">Privacy & Security</Link>
            <Link href="/contact" className="hover:text-sage">Contact</Link>
          </div>
          <span>© {new Date().getFullYear()} Trust Buddy Inc. Demo Platform.</span>
        </div>
      </footer>
    </div>
  );
}
