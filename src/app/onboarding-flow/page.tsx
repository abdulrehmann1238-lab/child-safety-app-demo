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
      title="Application Onboarding Journey"
      subtitle="Complete our age gate and parent consent pin procedures to sync active child profiles."
      category="Onboarding Flow"
      icon={<UserCheck className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Interactive Steps</h3>
          <p className="text-xs text-sage-dark/70 leading-relaxed font-semibold">
            Trust Buddy sets up profiles cleanly by validating ages and checking consent PINs.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-xs pt-2">
            <div className="p-4 bg-cream rounded-2xl border border-sage-light/20">
              <span className="text-xl block">1</span>
              <p className="font-bold text-sage-dark mt-1">Age verification</p>
              <p className="text-[10px] text-sage-dark/50 font-semibold mt-0.5">Slider verifying child age</p>
            </div>
            <div className="p-4 bg-cream rounded-2xl border border-sage-light/20">
              <span className="text-xl block">2</span>
              <p className="font-bold text-sage-dark mt-1">Parent pin check</p>
              <p className="text-[10px] text-sage-dark/50 font-semibold mt-0.5">Authorization code verification</p>
            </div>
            <div className="p-4 bg-cream rounded-2xl border border-sage-light/20">
              <span className="text-xl block">3</span>
              <p className="font-bold text-sage-dark mt-1">Face ID config</p>
              <p className="text-[10px] text-sage-dark/50 font-semibold mt-0.5">Biometric logs synchronization</p>
            </div>
          </div>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
