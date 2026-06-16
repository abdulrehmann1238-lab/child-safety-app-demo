"use client";

import { ShieldAlert, Key, HelpCircle, HardDrive, RefreshCcw, Lock } from "lucide-react";
import Link from "next/link";

export default function PrivacySecurity() {
  return (
    <div className="min-h-screen bg-cream flex flex-col font-sans">
      
      {/* Header */}
      <header className="bg-white border-b border-sage-light/20 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-sage flex items-center justify-center text-white shadow-xs">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="font-display font-bold text-lg text-sage-dark tracking-tight">Trust Buddy</span>
          </Link>
          <Link href="/" className="text-xs font-semibold text-sage hover:underline">
            Back to Site
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12 space-y-12">
        
        {/* Hero title */}
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-sage-light text-sage text-3xs font-bold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5" />
            <span>End-to-End Encrypted</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-sage-dark tracking-tight">
            Privacy & Security Architecture
          </h1>
          <p className="text-xs md:text-sm text-sage-dark/70 leading-relaxed font-medium">
            Trust Buddy was architected with a security-first design pattern. We encrypt every chat signal and strip PII log anchors, ensuring that families remain safe online.
          </p>
        </div>

        {/* Security Pillars */}
        <div className="space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-sage/80">Our Security Standards</h2>
          
          <div className="space-y-4">
            {[
              {
                title: "AES-256 Chat Encryption",
                desc: "Messages exchanged between children and their safety circles are encrypted locally on devices before hitting the transit gateway. Server monitors cannot read conversation logs.",
                icon: Key,
                color: "text-sage"
              },
              {
                title: "Ephemeral Location Buffers",
                desc: "GPS tracking coordinates are buffered in memory and never stored long-term on disk. Coordinates are purged immediately after the safety session is resolved.",
                icon: HardDrive,
                color: "text-sky"
              },
              {
                title: "Biometrics Guard rails",
                desc: "Deactivating safety alerts or changing boundary regions requires immediate verification of Face ID / Touch ID or personal security PINs.",
                icon: ShieldAlert,
                color: "text-coral"
              }
            ].map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div key={i} className="bg-white border border-sage-light/20 p-5 rounded-2xl flex items-start space-x-4 shadow-2xs">
                  <div className={`p-2.5 rounded-xl bg-cream-dark/50 ${pillar.color} shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 text-xs">
                    <h3 className="font-display font-bold text-sm text-sage-dark">{pillar.title}</h3>
                    <p className="text-sage-dark/65 leading-relaxed font-medium">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Transparency FAQ */}
        <div className="space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-sage/80">Privacy Policy Summaries</h2>
          
          <div className="bg-white border border-sage-light/20 p-6 rounded-2xl space-y-4 divide-y divide-cream-dark/50 text-xs">
            <div className="pb-3.5 space-y-1">
              <span className="font-bold text-sage-dark block">Do you share data with schools?</span>
              <span className="text-sage-dark/70 block leading-relaxed font-medium">No. Data is shared only with adults who have been explicitly added to the safety circle by the account owner.</span>
            </div>
            <div className="py-3.5 space-y-1">
              <span className="font-bold text-sage-dark block">Can children delete their location histories?</span>
              <span className="text-sage-dark/70 block leading-relaxed font-medium">Yes. Parents can delete histories immediately through the web dashboard panel. We purge histories automatically every 7 days regardless.</span>
            </div>
            <div className="pt-3.5 space-y-1">
              <span className="font-bold text-sage-dark block">How is my financial payment details protected?</span>
              <span className="text-sage-dark/70 block leading-relaxed font-medium">Payment structures are handled directly through Apple Pay and Google Pay frameworks, securing credentials locally. We store no credit card details.</span>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-sage-light/20 py-6 text-center text-3xs text-sage-dark/65 mt-12">
        <span>© {new Date().getFullYear()} Trust Buddy Inc. Security Architecture Overview.</span>
      </footer>

    </div>
  );
}
