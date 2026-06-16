"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, Heart, MapPin, Smile, BookOpen, Star, Sparkles, Check, 
  HelpCircle, ChevronDown, Compass, Lock, Eye, AlertCircle, ArrowUpRight
} from "lucide-react";
import LoadingScreen from "@/components/LoadingScreen";
import DeviceSimulator from "@/components/DeviceSimulator";
import Link from "next/link";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Auto scroll to top on reload, prevent visual scrolling jumps
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const faqs = [
    {
      q: "How does Trust Buddy ensure my child's data is secure?",
      a: "All messaging stream and GPS coordinates are encrypted end-to-end. We do not track children in the background when they are inside specified 'Safe Zones' like home or school, and we sell zero data to third parties. We are 100% compliant with COPPA regulations.",
    },
    {
      q: "What is the 'Help Me Explain' tool?",
      a: "It's an interactive safety wizard designed for children. If they feel unsafe, uncomfortable, or lost, they click a button and answer simple emoji-guided questions. The system compiles a detailed, reassuring text that is sent to parent guardians instantly.",
    },
    {
      q: "Is there a real-time boundary limit check?",
      a: "Yes. Using geofencing technology, parents can set a boundary radius (e.g. 200 meters). If a child exits the route or zone, parent monitors receive a push notification and SMS, enabling immediate live map updates.",
    },
  ];

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="min-h-screen flex flex-col bg-cream"
        >
          {/* Header Navigation */}
          <header className="sticky top-0 z-40 bg-cream/80 backdrop-blur-md border-b border-sage-light/20 px-6 py-4">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              
              {/* Brand Logo */}
              <Link href="/" className="flex items-center space-x-2.5 hover:opacity-90 transition-opacity">
                <div className="w-8 h-8 rounded-xl bg-sage flex items-center justify-center text-white shadow-xs">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <span className="font-display font-bold text-lg text-sage-dark tracking-tight">Trust Buddy</span>
              </Link>

              {/* Nav Links */}
              <nav className="hidden md:flex items-center space-x-8 text-xs font-semibold tracking-wide text-sage-dark/80">
                <a href="#about" className="hover:text-sage transition-colors">About</a>
                <a href="#features" className="hover:text-sage transition-colors">Features</a>
                <a href="#simulator" className="hover:text-sage transition-colors">Live App Demo</a>
                <a href="#pricing" className="hover:text-sage transition-colors">Plans</a>
                <Link href="/coppa" className="hover:text-sage transition-colors">COPPA Compliance</Link>
                <Link href="/admin" className="hover:text-sage transition-colors flex items-center">
                  <span>Parent Portal</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
                </Link>
              </nav>

              {/* CTAs */}
              <div className="flex items-center space-x-3">
                <a
                  href="#simulator"
                  className="px-4 py-2 bg-sage hover:bg-sage-dark text-white rounded-full text-xs font-semibold shadow-xs hover:shadow-md cursor-pointer transition-all hover:scale-102"
                >
                  Try Demo App
                </a>
              </div>

            </div>
          </header>

          {/* 1. Hero Section */}
          <section className="relative px-6 pt-16 pb-20 md:py-32 overflow-hidden bg-gradient-to-b from-cream via-cream to-[#FAF9F6]">
            
            {/* Soft Ambient Blobs */}
            <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-sage-light/20 blur-3xl pointer-events-none" />
            <div className="absolute top-1/3 right-1/10 w-96 h-96 rounded-full bg-sky-light/25 blur-3xl pointer-events-none" />

            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
              
              {/* Hero Text */}
              <div className="flex-1 space-y-6 text-center lg:text-left">
                <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-sage-light text-sage text-2xs font-bold uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Redefining Child Security</span>
                </span>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-light text-sage-dark tracking-tight leading-none text-balance">
                  Help Is Always <br className="hidden md:inline" />
                  <span className="font-bold">Within Reach</span>
                </h1>
                
                <p className="text-sm md:text-base lg:text-lg text-sage-dark/70 leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Trust Buddy connects children with trusted adults instantly when they need support most. Fully customized, secure, and built with child privacy regulations at the core.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
                  <a
                    href="#simulator"
                    className="w-full sm:w-auto px-7 py-3 bg-sage hover:bg-sage-dark text-white rounded-full text-sm font-semibold shadow-md cursor-pointer hover:shadow-lg transition-all hover:scale-102"
                  >
                    Explore App Simulator
                  </a>
                  <Link
                    href="/coppa"
                    className="w-full sm:w-auto px-7 py-3 bg-white hover:bg-sage-light/10 text-sage border border-sage-light/40 rounded-full text-sm font-semibold cursor-pointer shadow-xs transition-all"
                  >
                    Read Compliance Plan
                  </Link>
                </div>
              </div>

              {/* Animated Phone Mockup Preview */}
              <div className="flex-1 relative w-full max-w-sm lg:max-w-md mx-auto flex items-center justify-center">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="relative w-72 h-[450px] bg-slate-900 rounded-[36px] p-2 shadow-2xl border-4 border-slate-700/80 overflow-hidden flex flex-col"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-900 rounded-b-xl z-20" />
                  <div className="flex-1 rounded-[28px] overflow-hidden bg-cream flex flex-col justify-between p-4 pt-6 relative border border-cream-dark">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-sage-light flex items-center justify-center text-xs">👦</div>
                      <div>
                        <h4 className="text-[10px] font-bold text-sage-dark">Leo's Phone</h4>
                        <p className="text-4xs uppercase tracking-wide text-sage font-bold">Secure Active</p>
                      </div>
                    </div>
                    
                    <div className="bg-white border border-sage-light/20 p-3 rounded-xl shadow-2xs space-y-1.5">
                      <p className="text-4xs text-sage font-bold uppercase">Safe Path Verified</p>
                      <p className="text-3xs text-sage-dark font-medium leading-tight">Walking from school. GPS coordinates locked.</p>
                    </div>

                    <div className="w-full py-2 bg-coral rounded-xl text-white text-center text-xs font-bold shadow-md cursor-pointer hover:scale-102 transition-transform">
                      Hold SOS (3s)
                    </div>
                  </div>
                </motion.div>
                
                {/* Accent Floating Badge */}
                <div className="absolute -top-6 -right-6 bg-white border border-sage-light/20 px-4 py-3 rounded-2xl shadow-lg flex items-center space-x-2 animate-float">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <span className="block text-3xs font-bold text-sage-dark">E2E Encrypted</span>
                    <span className="block text-[10px] text-sage-dark/60">GPS Coordinates Protected</span>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* 2. Brand Statistics & Trust */}
          <section id="about" className="py-12 bg-white border-y border-sage-light/20 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <span className="block text-3xl font-display font-semibold text-sage-dark">99.9%</span>
                <span className="text-3xs uppercase tracking-widest font-semibold text-sage/75">Alert Delivery Rate</span>
              </div>
              <div>
                <span className="block text-3xl font-display font-semibold text-sage-dark">&lt; 2 Sec</span>
                <span className="text-3xs uppercase tracking-widest font-semibold text-sage/75">Guardian SMS Pushes</span>
              </div>
              <div>
                <span className="block text-3xl font-display font-semibold text-sage-dark">100%</span>
                <span className="text-3xs uppercase tracking-widest font-semibold text-sage/75">COPPA Compliant</span>
              </div>
              <div>
                <span className="block text-3xl font-display font-semibold text-sage-dark">12,400+</span>
                <span className="text-3xs uppercase tracking-widest font-semibold text-sage/75">Families Reassured</span>
              </div>
            </div>
          </section>

          {/* 3. Product Vision & Features */}
          <section id="features" className="py-20 px-6 bg-cream">
            <div className="max-w-5xl mx-auto space-y-16">
              
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-2xs font-bold uppercase tracking-widest text-sage">Ecosystem Features</span>
                <h2 className="text-3xl md:text-4xl font-display font-light text-sage-dark leading-tight text-balance">
                  Designed for <span className="font-bold">Warmth, Reassurance, and Safety</span>
                </h2>
                <p className="text-xs md:text-sm text-sage-dark/75">
                  We built our communication layout from the ground up, avoiding generic alerts to provide children with tools they actually enjoy using.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Card 1 */}
                <div className="bg-white p-6 rounded-2xl border border-sage-light/25 shadow-xs space-y-4">
                  <div className="w-10 h-10 bg-sage-light rounded-xl flex items-center justify-center text-sage">
                    <Heart className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-sage-dark">Reassuring Design</h3>
                  <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
                    Soft, welcoming aesthetics encourage children to utilize the platform daily without inducing anxiety or feelings of excessive surveillance.
                  </p>
                </div>

                {/* Card 2 */}
                <div className="bg-white p-6 rounded-2xl border border-sage-light/25 shadow-xs space-y-4">
                  <div className="w-10 h-10 bg-sky-light rounded-xl flex items-center justify-center text-sky">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-sage-dark">Safe Boundaries</h3>
                  <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
                    Configure custom geofence safety zones (Home, School, Park). Get instant verification updates when coordinates change.
                  </p>
                </div>

                {/* Card 3 */}
                <div className="bg-white p-6 rounded-2xl border border-sage-light/25 shadow-xs space-y-4">
                  <div className="w-10 h-10 bg-coral-light/50 rounded-xl flex items-center justify-center text-coral">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-sage-dark">Help Me Explain</h3>
                  <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
                    Guided interactive questionnaire wizard compiles structured messages during uncomfortable situations, taking the burden off kids.
                  </p>
                </div>

              </div>
            </div>
          </section>

          {/* 4. Interactive Simulator Workspace Section */}
          <section id="simulator" className="py-20 bg-white px-6 border-y border-sage-light/20 relative">
            <div className="max-w-6xl mx-auto space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-2xs font-bold uppercase tracking-widest text-sage">Interactive Prototype</span>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-sage-dark tracking-tight">
                  Try the Live Application Flows
                </h2>
                <p className="text-xs md:text-sm text-sage-dark/75 leading-relaxed">
                  Interact directly with the prototype. Switch between the onboarding flows, biometrics setup, check-in channels, live GPS coordinate tracking, and the custom SOS button.
                </p>
              </div>

              {/* Simulator Component */}
              <DeviceSimulator />
            </div>
          </section>

          {/* 5. Subscription Pricing Plans */}
          <section id="pricing" className="py-20 bg-cream px-6">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-2xs font-bold uppercase tracking-widest text-sage">Simple Pricing</span>
                <h2 className="text-3xl font-display font-bold text-sage-dark tracking-tight">
                  Subscription Plans
                </h2>
                <p className="text-xs text-sage-dark/70 leading-relaxed">
                  Start securing your family with our transparent options. Both plans support fully simulated features in the demo workspace above.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                
                {/* Plan 1 */}
                <div className="bg-white p-6 rounded-3xl border border-sage-light/30 shadow-xs flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-sage bg-sage-light px-2.5 py-0.5 rounded-full uppercase">Basic Buddy</span>
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold font-display text-sage-dark">$7.99</span>
                      <span className="text-xs text-sage-dark/60 font-medium ml-1">/ month</span>
                    </div>
                    <ul className="space-y-2.5 text-xs text-sage-dark/80">
                      {[
                        "Up to 2 Guardians in Safety Circle",
                        "Real-time Geofence monitoring",
                        "End-to-End Chat security",
                        "Basic Help Me Explain wizard"
                      ].map((feat) => (
                        <li key={feat} className="flex items-center space-x-2">
                          <Check className="w-3.5 h-3.5 text-sage shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href="#simulator"
                    className="w-full py-2.5 rounded-xl bg-sage-light/50 text-sage hover:bg-sage-light text-xs font-semibold text-center transition-all cursor-pointer"
                  >
                    Select Plan
                  </a>
                </div>

                {/* Plan 2 */}
                <div className="bg-white p-6 rounded-3xl border-2 border-sage shadow-md flex flex-col justify-between space-y-6 relative overflow-hidden">
                  <div className="absolute top-3 right-3 bg-sage text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                    Popular
                  </div>
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-sky bg-sky-light px-2.5 py-0.5 rounded-full uppercase">Premium Guard</span>
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold font-display text-sage-dark">$12.99</span>
                      <span className="text-xs text-sage-dark/60 font-medium ml-1">/ month</span>
                    </div>
                    <ul className="space-y-2.5 text-xs text-sage-dark/80">
                      {[
                        "Unlimited Guardian Circles",
                        "Advanced Geofencing Boundaries",
                        "Biometric Security Lock",
                        "Detailed SOS Timelines & Logs",
                        "24/7 Safety Check-ins System"
                      ].map((feat) => (
                        <li key={feat} className="flex items-center space-x-2">
                          <Check className="w-3.5 h-3.5 text-sage shrink-0" />
                          <span className="font-semibold">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href="#simulator"
                    className="w-full py-2.5 rounded-xl bg-sage hover:bg-sage-dark text-white text-xs font-semibold text-center transition-all cursor-pointer shadow-sm"
                  >
                    Select Plan
                  </a>
                </div>

              </div>
            </div>
          </section>

          {/* 6. Testimonials Section */}
          <section className="py-20 bg-white px-6">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center max-w-xl mx-auto space-y-3">
                <span className="text-2xs font-bold uppercase tracking-widest text-sage">Parent Feedback</span>
                <h2 className="text-3xl font-display font-bold text-sage-dark">
                  What Families Say
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    quote: "Trust Buddy gives us complete peace of mind without feeling like we are monitoring our daughter's every second. The design is beautiful and reassuring.",
                    author: "Sarah Jenkins",
                    role: "Mother of Leo, 10"
                  },
                  {
                    quote: "My son used the Explain Tool when his school bus was delayed. The message he sent was so clear, it completely bypassed the normal panic.",
                    author: "David Vance",
                    role: "Father of Arthur, 8"
                  }
                ].map((item, idx) => (
                  <div key={idx} className="bg-cream-dark/30 p-6 rounded-2xl border border-sage-light/20 relative space-y-4">
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-sage-dark/80 italic leading-relaxed">"{item.quote}"</p>
                    <div>
                      <span className="block text-xs font-bold text-sage-dark">{item.author}</span>
                      <span className="block text-3xs text-sage-dark/60">{item.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. FAQs */}
          <section className="py-20 bg-cream px-6 border-t border-sage-light/20">
            <div className="max-w-3xl mx-auto space-y-10">
              <div className="text-center space-y-2">
                <span className="text-2xs font-bold uppercase tracking-widest text-sage">Help & Support</span>
                <h2 className="text-3xl font-display font-bold text-sage-dark">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div key={i} className="bg-white rounded-xl border border-sage-light/20 overflow-hidden shadow-2xs">
                    <button
                      onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-sage-light/10 transition-colors"
                    >
                      <span className="font-display font-semibold text-xs md:text-sm text-sage-dark">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-sage transition-transform ${activeFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {activeFaq === i && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-xs text-sage-dark/70 leading-relaxed border-t border-cream-dark/50 pt-2 font-medium">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Prototype Showcase Hub */}
          <section id="showcase-hub" className="py-20 bg-cream-dark/20 px-6 border-t border-sage-light/20">
            <div className="max-w-6xl mx-auto space-y-12">
              
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-2xs font-bold uppercase tracking-widest text-sage block">Prototype Showcase Hub</span>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-sage-dark tracking-tight">
                  Explore the Complete 32-Page Demo Suite
                </h2>
                <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
                  We designed and built all 32 custom routing nodes representing the entire Trust Buddy product. Select any card below to review journeys, custom settings, parental configurations, and simulated biometrics.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Column 1: Core Platform Experience */}
                <div className="bg-white p-6 rounded-3xl border border-sage-light/20 shadow-2xs space-y-4">
                  <h3 className="font-display font-bold text-sm text-sage-dark flex items-center space-x-2 border-b border-cream-dark pb-3">
                    <span className="text-base">🌐</span>
                    <span>Core Platform Experience</span>
                  </h3>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-2xs font-sans font-medium text-sage-dark/85">
                    <Link href="/" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Landing Page</span></Link>
                    <Link href="/about" className="hover:text-sage transition-colors flex items-center gap-1"><span>• About Platform</span></Link>
                    <Link href="/features" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Features Ecosystem</span></Link>
                    <Link href="/testimonials" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Testimonials</span></Link>
                    <Link href="/success-stories" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Success Stories</span></Link>
                    <Link href="/faq" className="hover:text-sage transition-colors flex items-center gap-1"><span>• FAQ Accordion</span></Link>
                    <Link href="/contact" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Contact Advisors</span></Link>
                    <Link href="/coppa" className="hover:text-sage transition-colors flex items-center gap-1"><span>• COPPA Audit Plan</span></Link>
                    <Link href="/privacy" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Privacy & Security</span></Link>
                  </div>
                </div>

                {/* Column 2: User Journeys & Guides */}
                <div className="bg-white p-6 rounded-3xl border border-sage-light/20 shadow-2xs space-y-4">
                  <h3 className="font-display font-bold text-sm text-sage-dark flex items-center space-x-2 border-b border-cream-dark pb-3">
                    <span className="text-base">🚶‍♂️</span>
                    <span>User Journeys & Guides</span>
                  </h3>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-2xs font-sans font-medium text-sage-dark/85">
                    <Link href="/child-journey" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Child Safe Journey</span></Link>
                    <Link href="/parent-journey" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Parent Monitoring</span></Link>
                    <Link href="/trusted-adult-journey" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Backup Adult Journey</span></Link>
                    <Link href="/educational-resources" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Parent Guides</span></Link>
                    <Link href="/kids-resources" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Kids Safety Corner</span></Link>
                    <Link href="/parental-controls" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Parental Limits</span></Link>
                  </div>
                </div>

                {/* Column 3: Interactive Simulations */}
                <div className="bg-white p-6 rounded-3xl border border-sage-light/20 shadow-2xs space-y-4">
                  <h3 className="font-display font-bold text-sm text-sage-dark flex items-center space-x-2 border-b border-cream-dark pb-3">
                    <span className="text-base">📱</span>
                    <span>Interactive simulations</span>
                  </h3>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-2xs font-sans font-medium text-sage-dark/85">
                    <Link href="/messaging-demo" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Safety Messenger</span></Link>
                    <Link href="/emergency-alert-demo" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Emergency SOS</span></Link>
                    <Link href="/location-sharing-demo" className="hover:text-sage transition-colors flex items-center gap-1"><span>• GPS Location Map</span></Link>
                    <Link href="/safety-prompts-demo" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Quick Chat Prompts</span></Link>
                    <Link href="/help-me-explain-demo" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Explain Wizard</span></Link>
                    <Link href="/emergency-timeline-demo" className="hover:text-sage transition-colors flex items-center gap-1"><span>• SOS Log Timeline</span></Link>
                    <Link href="/app-screens-showcase" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Screen Showcase</span></Link>
                    <Link href="/download-app-section" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Install App Links</span></Link>
                    <Link href="/admin" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Parent Dashboard</span></Link>
                  </div>
                </div>

                {/* Column 4: Setup, Settings & Payments */}
                <div className="bg-white p-6 rounded-3xl border border-sage-light/20 shadow-2xs space-y-4">
                  <h3 className="font-display font-bold text-sm text-sage-dark flex items-center space-x-2 border-b border-cream-dark pb-3">
                    <span className="text-base">💳</span>
                    <span>Setup, Settings & Payments</span>
                  </h3>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-2xs font-sans font-medium text-sage-dark/85">
                    <Link href="/onboarding-flow" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Setup Onboarding</span></Link>
                    <Link href="/age-verification-flow" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Age Gate Slider</span></Link>
                    <Link href="/parent-consent-flow" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Consent PIN Check</span></Link>
                    <Link href="/biometric-verification-flow" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Biometrics Config</span></Link>
                    <Link href="/settings" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Account Settings</span></Link>
                    <Link href="/profile" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Guardian Profile</span></Link>
                    <Link href="/notification-center" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Notification Center</span></Link>
                    <Link href="/check-in-system" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Check-in System</span></Link>
                    <Link href="/safety-circle-management" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Circle Management</span></Link>
                    <Link href="/subscription-management" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Licensing & Invoices</span></Link>
                    <Link href="/mock-payment-flow" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Biometric Checkout</span></Link>
                    <Link href="/subscription-plans" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Subscription Plans</span></Link>
                    <Link href="/non-existent-page" className="hover:text-sage transition-colors flex items-center gap-1"><span>• Boundary 404 Page</span></Link>
                  </div>
                </div>

              </div>

            </div>
          </section>

          {/* 8. Download Section */}
          <section className="py-20 bg-white px-6 relative overflow-hidden">
            <div className="max-w-4xl mx-auto bg-sage-light/30 border border-sage-light/40 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
              <div className="space-y-3 text-center md:text-left">
                <span className="text-3xs font-bold uppercase tracking-wider text-sage">Join the Guard</span>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-sage-dark">
                  Protecting What Matters Most
                </h2>
                <p className="text-xs text-sage-dark/70 max-w-sm">
                  Download the application on iOS and Android devices to secure your safety boundaries.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="px-5 py-2.5 bg-black hover:bg-slate-900 text-white rounded-xl flex items-center space-x-2.5 shadow-md cursor-pointer transition-transform hover:scale-102">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.11.09 2.26-.57 2.95-1.39" /></svg>
                  <div className="text-left leading-none">
                    <span className="block text-[8px] uppercase opacity-75">Download on the</span>
                    <span className="block text-xs font-semibold">App Store</span>
                  </div>
                </div>

                <div className="px-5 py-2.5 bg-black hover:bg-slate-900 text-white rounded-xl flex items-center space-x-2.5 shadow-md cursor-pointer transition-transform hover:scale-102">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M5.25 3.25L13.5 11.5l-8.25 8.25M5.25 3.25v16.5M5.25 3.25L15.75 12 5.25 20.75M13.5 11.5l5.25-5.25-5.25 5.25 5.25 5.25-5.25-5.25z" /></svg>
                  <div className="text-left leading-none">
                    <span className="block text-[8px] uppercase opacity-75">Get it on</span>
                    <span className="block text-xs font-semibold">Google Play</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 9. Site Footer */}
          <footer className="bg-cream border-t border-sage-light/25 px-6 py-12 text-xs text-sage-dark/65">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
              
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-lg bg-sage flex items-center justify-center text-white">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <span className="font-display font-bold text-sm text-sage-dark">Trust Buddy</span>
                </div>
                <p className="text-3xs leading-relaxed font-medium">
                  Warm, reassuring communication platform designed for children's security and parental peace of mind.
                </p>
              </div>

              <div>
                <h4 className="font-display font-bold text-sage-dark mb-3">Product</h4>
                <ul className="space-y-2 font-medium text-3xs">
                  <li><a href="#features" className="hover:text-sage">Features</a></li>
                  <li><a href="#simulator" className="hover:text-sage">App Simulator</a></li>
                  <li><a href="#pricing" className="hover:text-sage">Pricing Plans</a></li>
                  <li><Link href="/admin" className="hover:text-sage">Parent Dashboard Portal</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-display font-bold text-sage-dark mb-3">Compliance</h4>
                <ul className="space-y-2 font-medium text-3xs">
                  <li><Link href="/coppa" className="hover:text-sage">COPPA Compliance</Link></li>
                  <li><Link href="/privacy" className="hover:text-sage">Privacy Policy</Link></li>
                  <li><span className="hover:text-sage cursor-pointer">Terms of Service</span></li>
                  <li><span className="hover:text-sage cursor-pointer">Safety Guidelines</span></li>
                </ul>
              </div>

              <div>
                <h4 className="font-display font-bold text-sage-dark mb-3">Company</h4>
                <ul className="space-y-2 font-medium text-3xs">
                  <li><span className="hover:text-sage cursor-pointer">About Us</span></li>
                  <li><span className="hover:text-sage cursor-pointer">Careers</span></li>
                  <li><span className="hover:text-sage cursor-pointer">Press Kit</span></li>
                  <li><span className="hover:text-sage cursor-pointer">Contact Support</span></li>
                </ul>
              </div>

            </div>

            <div className="max-w-6xl mx-auto border-t border-sage-light/20 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-3xs font-medium">
              <span>© {new Date().getFullYear()} Trust Buddy Inc. All rights reserved.</span>
              <div className="flex space-x-4">
                <span className="hover:text-sage cursor-pointer">Twitter</span>
                <span className="hover:text-sage cursor-pointer">Instagram</span>
                <span className="hover:text-sage cursor-pointer">LinkedIn</span>
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </>
  );
}
