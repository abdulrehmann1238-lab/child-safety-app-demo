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
      title="A Child's Day: Walking Safely"
      subtitle="See how Trust Buddy guides a child (e.g. Leo) from school dismissal to safe arrival at home without inducing anxiety."
      category="Child Journey"
      icon={<Compass className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Leo's Journey Timeline</h3>
          
          <div className="space-y-6 text-xs font-sans relative pl-6 border-l border-sage-light/40">
            <div className="relative">
              <span className="absolute -left-[30px] top-0.5 w-4.5 h-4.5 rounded-full bg-sage flex items-center justify-center text-[10px] text-white">1</span>
              <div>
                <p className="font-semibold text-sage-dark">3:30 PM — School Check-in</p>
                <p className="text-3xs text-sage-dark/65 mt-0.5">School ends. Leo taps "Check In" from his app shortcut. Mom receives confirmation instantly.</p>
              </div>
            </div>
            <div className="relative">
              <span className="absolute -left-[30px] top-0.5 w-4.5 h-4.5 rounded-full bg-sky flex items-center justify-center text-[10px] text-white">2</span>
              <div>
                <p className="font-semibold text-sage-dark">3:42 PM — Path Tracking Geofence</p>
                <p className="text-3xs text-sage-dark/65 mt-0.5">Leo walks home. The app updates his location locally in the background. Route coordinates stay verified.</p>
              </div>
            </div>
            <div className="relative">
              <span className="absolute -left-[30px] top-0.5 w-4.5 h-4.5 rounded-full bg-coral flex items-center justify-center text-[10px] text-white">3</span>
              <div>
                <p className="font-semibold text-sage-dark">3:52 PM — Central Park Crossing</p>
                <p className="text-3xs text-sage-dark/65 mt-0.5">Leo enters the park. A minor path diversion checks out okay. Leo uses "Help Me Explain" to notify Mom of a small delay.</p>
              </div>
            </div>
            <div className="relative">
              <span className="absolute -left-[30px] top-0.5 w-4.5 h-4.5 rounded-full bg-emerald-600 flex items-center justify-center text-[10px] text-white">4</span>
              <div>
                <p className="font-semibold text-sage-dark">4:05 PM — Safe Zone Arrival</p>
                <p className="text-3xs text-sage-dark/65 mt-0.5">Leo arrives home. Trust Buddy deactivates active GPS tracking and locks down into standby power mode.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
