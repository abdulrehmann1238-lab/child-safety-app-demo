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
      title="Parental Security Calibration"
      subtitle="Customise your child's geofences, notification thresholds, and security locks dynamically."
      category="Parental Controls"
      icon={<Settings2 className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Security Locks Calibration</h3>
          
          <div className="space-y-4 text-xs font-sans">
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">Geofence Out-of-bounds Alert</p>
                <p className="text-3xs text-sage-dark/50">Triggers SMS if child exits route path by &gt; 250m</p>
              </div>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">Voice-memo Recording</p>
                <p className="text-3xs text-sage-dark/50">Automatically buffer local microphone audio on SOS trigger</p>
              </div>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>

            <div className="flex justify-between items-center py-2">
              <div>
                <p className="font-semibold text-sage-dark">Auto-checkins Timer</p>
                <p className="text-3xs text-sage-dark/50">Check school arrival every morning between 8:15 - 8:45 AM</p>
              </div>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>
          </div>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
