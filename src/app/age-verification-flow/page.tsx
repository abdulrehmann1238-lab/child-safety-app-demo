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
      title="Verify Child Age Gate"
      subtitle="COPPA compliance mandates age gate checks before setting up workspace credentials."
      category="Age verification"
      icon={<UserCheck className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6 text-center">
        <h3 className="font-display font-bold text-sm text-sage-dark">Enter Child's Age</h3>
        <p className="text-xs text-sage-dark/70 px-4 leading-relaxed font-semibold">Please select your child's age to calibrate default privacy parameters.</p>
        
        <div className="py-6 space-y-4">
          <span className="text-3xl font-bold font-display text-sage">10 Years Old</span>
          <input type="range" min="5" max="18" defaultValue="10" className="w-full accent-sage h-1.5 bg-sage-light rounded-lg cursor-pointer" />
        </div>
        
        <button onClick={() => alert('Age Confirmed')} className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white font-semibold rounded-xl text-xs cursor-pointer shadow-xs">
          Confirm Age Check
        </button>
      </div>
    
    </ShowcasePage>
  );
}
