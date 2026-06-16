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
      title="Emergency Alert Flow Simulator"
      subtitle="Simulate a cinematic SOS trigger, showing alerts propagating, location locks, and emergency responder timelines."
      category="Emergency Flow"
      icon={<ShieldAlert className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-sm mx-auto bg-slate-900 rounded-[50px] p-3 shadow-2xl border-4 border-slate-700/80 h-[650px] overflow-hidden">
        <div className="w-full h-full bg-cream rounded-[40px] overflow-hidden flex flex-col justify-between p-6 pt-8 relative">
          <div className="text-center space-y-4 pt-10">
            <div className="w-16 h-16 bg-coral/10 rounded-full mx-auto flex items-center justify-center text-coral animate-ping">
              <span className="text-xl">🚨</span>
            </div>
            <h3 className="text-lg font-display font-bold text-coral">EMERGENCY SOS SENDING</h3>
            <p className="text-2xs text-sage-dark/70 px-4 leading-relaxed font-medium">
              We notified Mother Sarah and Uncle Dave. GPS path is locked.
            </p>
          </div>
          
          <div className="bg-white border border-coral-light p-4 rounded-xl space-y-2.5 text-xs text-left shadow-xs">
            <p className="text-4xs uppercase tracking-wider font-bold text-coral">Active Timeline Updates</p>
            <div className="space-y-1.5 font-sans">
              <p className="text-sage font-semibold flex items-center gap-1">✓ Coordinates Shared (37.774°N)</p>
              <p className="text-sage font-semibold flex items-center gap-1">✓ Primary SMS Sent (Mom Sarah)</p>
              <p className="text-amber-500 font-semibold flex items-center gap-1 animate-pulse">⏰ Calling Backing Circle...</p>
            </div>
          </div>
          
          <Link href="/" className="w-full py-2.5 text-center bg-white hover:bg-coral-light/20 text-coral border border-coral/30 rounded-xl text-xs font-semibold cursor-pointer transition-all">
            Back to Safe Zone
          </Link>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
