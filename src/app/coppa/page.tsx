"use client";

import { useState } from "react";
import { Shield, Lock, Award, UserCheck, ChevronRight, EyeOff, FileText, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function CoppaCompliance() {
  const [activeTab, setActiveTab] = useState<"overview" | "flow" | "pii">("overview");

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

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 space-y-10">
        
        {/* Title Hero */}
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-3xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>FTC COPPA Audit Certified</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-light text-sage-dark leading-tight">
            Our Commitment to <span className="font-bold">Child Privacy</span>
          </h1>
          <p className="text-xs md:text-sm text-sage-dark/75 max-w-2xl leading-relaxed font-medium">
            Trust Buddy is built with safety, privacy, and absolute regulatory compliance as primary components. Here is how we verify identities, request consents, and protect children's Personally Identifiable Information (PII).
          </p>
        </div>

        {/* Dynamic Segment Selector */}
        <div className="flex bg-cream-dark/60 p-0.5 rounded-xl border border-sage-light/40 text-xs md:text-sm max-w-lg">
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex-1 py-2.5 rounded-lg font-semibold transition-all cursor-pointer ${
              activeTab === "overview" ? "bg-white text-sage-dark shadow-sm" : "text-sage-dark/60 hover:text-sage-dark"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("flow")}
            className={`flex-1 py-2.5 rounded-lg font-semibold transition-all cursor-pointer ${
              activeTab === "flow" ? "bg-white text-sage-dark shadow-sm" : "text-sage-dark/60 hover:text-sage-dark"
            }`}
          >
            Consent Workflow
          </button>
          <button
            onClick={() => setActiveTab("pii")}
            className={`flex-1 py-2.5 rounded-lg font-semibold transition-all cursor-pointer ${
              activeTab === "pii" ? "bg-white text-sage-dark shadow-sm" : "text-sage-dark/60 hover:text-sage-dark"
            }`}
          >
            PII Protections
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="bg-white border border-sage-light/20 rounded-2xl p-6 md:p-8 shadow-xs">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <h2 className="text-lg md:text-xl font-display font-bold text-sage-dark flex items-center space-x-2">
                <Shield className="w-5 h-5 text-sage animate-pulse" />
                <span>The COPPA Rule at Trust Buddy</span>
              </h2>
              <p className="text-xs md:text-sm text-sage-dark/70 leading-relaxed font-medium">
                The Children's Online Privacy Protection Act (COPPA) gives parents control over what information websites and online services can collect from kids under 13.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="border border-cream-dark p-4 rounded-xl space-y-2">
                  <h3 className="font-semibold text-xs text-sage-dark">Verifiable Parental Consent</h3>
                  <p className="text-2xs text-sage-dark/60 leading-normal">
                    We secure verifiable parental consent before enabling account creation for anyone under 13.
                  </p>
                </div>
                <div className="border border-cream-dark p-4 rounded-xl space-y-2">
                  <h3 className="font-semibold text-xs text-sage-dark">Zero Ads & Tracking</h3>
                  <p className="text-2xs text-sage-dark/60 leading-normal">
                    We run zero tracking cookies, zero marketing ads, and sell zero profile logs to data aggregators.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "flow" && (
            <div className="space-y-6">
              <h2 className="text-lg md:text-xl font-display font-bold text-sage-dark flex items-center space-x-2">
                <UserCheck className="w-5 h-5 text-sky" />
                <span>Consent Verification Journey</span>
              </h2>
              <p className="text-xs md:text-sm text-sage-dark/70 leading-relaxed font-medium">
                Our onboarding gate operates an FTC-approved flow to guarantee child verification:
              </p>

              {/* Step checklist */}
              <div className="space-y-4 pt-2 font-medium">
                {[
                  {
                    step: "1. Age Gate Check",
                    desc: "Children under 13 must submit their birth month and year to evaluate compliance needs."
                  },
                  {
                    step: "2. Verifiable Parent Consent Pin",
                    desc: "An authorization code is sent to the parent's email to verify identity and consent to profile setup."
                  },
                  {
                    step: "3. Safe Boundary Calibration",
                    desc: "Parents calibrate the geofence map settings and approve circle members before child logs on."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex space-x-3.5">
                    <div className="w-6 h-6 rounded-full bg-sage-light text-sage text-2xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-sage-dark">{item.step}</h4>
                      <p className="text-3xs text-sage-dark/60 leading-normal mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "pii" && (
            <div className="space-y-6">
              <h2 className="text-lg md:text-xl font-display font-bold text-sage-dark flex items-center space-x-2">
                <Lock className="w-5 h-5 text-coral" />
                <span>Personally Identifiable Information</span>
              </h2>
              <p className="text-xs md:text-sm text-sage-dark/70 leading-relaxed font-medium">
                Personally Identifiable Information (PII) is kept with strict offline storage guidelines:
              </p>

              <div className="divide-y divide-cream-dark/50 text-xs">
                {[
                  {
                    title: "Real-time Location Pushes",
                    desc: "Coordinates are streamed directly to parents via end-to-end socket channels, and are immediately cleared from our production database."
                  },
                  {
                    title: "User Profile Pictures",
                    desc: "Child profile avatars are represented using simple emojis by default. Real photos require guardian biometrics authorization."
                  },
                  {
                    title: "Historical Timeline Logs",
                    desc: "Safety event timelines expire and are securely deleted automatically after 7 days."
                  }
                ].map((pii, i) => (
                  <div key={i} className="py-3.5 flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="font-semibold text-sage-dark block">{pii.title}</span>
                      <span className="text-2xs text-sage-dark/60 block leading-normal">{pii.desc}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-4xs font-bold uppercase shrink-0">
                      Secured
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Legal footers */}
        <div className="bg-cream-dark/40 border border-sage-light/20 p-4 rounded-xl text-3xs text-sage-dark/70 leading-relaxed text-center font-medium">
          Need a copy of our raw database security policy or have concerns regarding compliance? <br />
          Contact our Legal DPO directly: <span className="font-semibold text-sage hover:underline cursor-pointer">privacy@trustbuddy.com</span>
        </div>

      </main>

      {/* Footer banner */}
      <footer className="bg-white border-t border-sage-light/20 py-6 text-center text-3xs text-sage-dark/60">
        <span>© {new Date().getFullYear()} Trust Buddy Inc. COPPA Compliance Policy.</span>
      </footer>

    </div>
  );
}
