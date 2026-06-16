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
      title="Install Trust Buddy Today"
      subtitle="Ready to calibrate your safety circle? Download the child application for iOS and Android."
      category="Download App"
      icon={<Shield className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs text-center space-y-6">
        <h3 className="font-display font-bold text-sm text-sage-dark">Get Connected Instantly</h3>
        <p className="text-xs text-sage-dark/70 font-semibold leading-relaxed">
          Install on your child's phone to configure background safe paths, geofences, and check-in schedules.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button className="px-5 py-2.5 bg-black hover:bg-slate-900 text-white rounded-xl flex items-center justify-center space-x-2 cursor-pointer transition-transform">
            <span className="text-xs">Download on App Store</span>
          </button>
          <button className="px-5 py-2.5 bg-black hover:bg-slate-900 text-white rounded-xl flex items-center justify-center space-x-2 cursor-pointer transition-transform">
            <span className="text-xs">Get on Google Play</span>
          </button>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
