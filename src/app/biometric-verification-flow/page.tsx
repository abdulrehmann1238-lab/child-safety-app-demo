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
      title="Biometric Scanning Activation"
      subtitle="Sync local Face ID credentials to bypass PIN entries during safety route notifications."
      category="Biometric Config"
      icon={<UserCheck className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs text-center space-y-6">
        <h3 className="font-display font-bold text-sm text-sage-dark">Configure Face ID</h3>
        <p className="text-xs text-sage-dark/70 leading-relaxed font-semibold">We use Apple's local Face ID framework. No face data is synced to cloud servers.</p>
        
        <div className="w-20 h-20 rounded-full border-2 border-sage bg-sage-light/20 mx-auto flex items-center justify-center text-sage animate-pulse">
          <span className="text-3xl">👤</span>
        </div>
        
        <button onClick={() => alert('Face ID Enabled!')} className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white font-semibold rounded-xl text-xs cursor-pointer shadow-xs">
          Enable Face ID Lock
        </button>
      </div>
    
    </ShowcasePage>
  );
}
