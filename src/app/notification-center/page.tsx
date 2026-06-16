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
      title="Notification Control Center"
      subtitle="Customize push alert patterns, emergency bypass pings, and daily check-in logs."
      category="Notification Center"
      icon={<Clock className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6">
          <h3 className="font-display font-bold text-sm text-sage-dark">Notification Prefs</h3>
          
          <div className="space-y-3 text-xs font-sans font-medium">
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">Instant SMS Pushes</p>
                <p className="text-3xs text-sage-dark/50">Dispatched during check-ins and boundary exit events</p>
              </div>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>

            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">High-Alert Ringing sound</p>
                <p className="text-3xs text-sage-dark/50">Loud siren sound during active SOS signals (ignores silent mode)</p>
              </div>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>
          </div>
          <button onClick={() => alert('Preferences Updated')} className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white rounded-xl font-semibold text-xs cursor-pointer shadow-xs">
            Save Preferences
          </button>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
