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
      title="Safety Check-In System"
      subtitle="Calibrate timing parameters for morning arrivals, route walks, and evening safety circles."
      category="Check-in System"
      icon={<Shield className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Current Check-in Channels</h3>
          
          <div className="space-y-3 text-xs font-sans font-medium">
            <div className="p-3 bg-cream-dark/30 border border-sage-light/20 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-semibold text-sage-dark">🏫 Morning School Arrival</p>
                <p className="text-3xs text-sage-dark/60 font-semibold">Checks school geofence by 8:45 AM daily</p>
              </div>
              <span className="text-3xs text-sage font-bold uppercase">Active</span>
            </div>
            
            <div className="p-3 bg-cream-dark/30 border border-sage-light/20 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-semibold text-sage-dark">🌳 Afternoon Park Crossing</p>
                <p className="text-3xs text-sage-dark/60 font-semibold">Checks park geofence by 4:00 PM daily</p>
              </div>
              <span className="text-3xs text-sage font-bold uppercase">Active</span>
            </div>
          </div>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
