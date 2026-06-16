"use client";

import ShowcasePage from "@/components/ShowcasePage";
import { Shield, Sparkles, MapPin, Compass, Lock, UserCheck, Clock, Users, BookOpen, Smile, CreditCard, Settings2, MessageSquare, ShieldAlert } from "lucide-react";
import Link from "next/link";
import ChatDemo from "@/components/ChatDemo";
import ExplainTool from "@/components/ExplainTool";
import InteractiveMap from "@/components/InteractiveMap";

export default function Page() {
  return (
    <ShowcasePage
      title="Our Vision for Children's Safety"
      subtitle="How Trust Buddy is rewriting child security guidelines to focus on reassurance, connection, and emotional health."
      category="About Platform"
      icon={<Shield className="w-3.5 h-3.5" />}
    >
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h3 className="text-xl font-display font-semibold text-sage-dark">Safety Without Surveillance</h3>
          <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
            Most child safety systems feel like trackers. They breed distrust, induce anxiety, and make children feel constantly watched.
          </p>
          <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
            Trust Buddy was designed differently. We believe security should empower connection. By giving children simple, emoji-driven tools and clean boundaries, we help them communicate with their families on their own terms.
          </p>
          <div className="p-4 bg-sage-light/35 border border-sage-light/40 rounded-2xl">
            <span className="block text-2xs uppercase tracking-widest font-bold text-sage mb-1">Our Core Rule</span>
            <span className="block text-xs text-sage-dark/80 italic font-medium">"Give parents real peace of mind while making kids feel supported, not supervised."</span>
          </div>
        </div>
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h4 className="font-display font-bold text-sm text-sage-dark">Product History Timeline</h4>
          <div className="space-y-4 text-xs font-sans">
            <div className="flex gap-3">
              <span className="text-sage font-bold">2024</span>
              <div>
                <p className="font-semibold text-sage-dark">Concept Conception</p>
                <p className="text-3xs text-sage-dark/60">Designed initial safety interface prototypes inspired by Calm and Apple Health.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-sage font-bold">2025</span>
              <div>
                <p className="font-semibold text-sage-dark">FTC Audit & COPPA Certification</p>
                <p className="text-3xs text-sage-dark/60">Audited PII encryption keys and verified children age-onboarding security protocols.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-sage font-bold">2026</span>
              <div>
                <p className="font-semibold text-sage-dark">Launch V1 Demo</p>
                <p className="text-3xs text-sage-dark/60">Began rolling out family workspaces to private cohorts globally.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
