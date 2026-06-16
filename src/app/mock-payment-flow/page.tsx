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
      title="Mock Apple Pay Checkout Flow"
      subtitle="Calibrate your premium license subscription using Face ID / Touch ID simulator."
      category="Mock Payment"
      icon={<CreditCard className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-sm mx-auto bg-slate-900 rounded-[50px] p-3 shadow-2xl border-4 border-slate-700/80 h-[560px] overflow-hidden">
        <div className="w-full h-full bg-cream rounded-[40px] overflow-hidden flex flex-col justify-between p-6 pt-8 relative">
          <div className="text-center pt-8 space-y-3">
            <span className="text-3xs font-bold text-sage bg-sage-light px-2 py-0.5 rounded-full uppercase">Premium Guard Sync</span>
            <h4 className="text-base font-display font-bold text-sage-dark">Verification Code</h4>
            <p className="text-2xs text-sage-dark/65 px-4 font-semibold leading-relaxed">Please authenticate with fingerprint to secure license keys.</p>
          </div>
          
          <button onClick={() => { alert('Fingerprint verified!'); }} className="w-20 h-20 rounded-full border-2 border-sage bg-sage-light/30 hover:scale-105 transition-all flex items-center justify-center mx-auto cursor-pointer">
            <span className="text-3xl">👤</span>
          </button>
          
          <Link href="/" className="w-full py-2.5 text-center border border-sage/20 text-sage rounded-xl text-xs font-semibold cursor-pointer">
            Cancel
          </Link>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
