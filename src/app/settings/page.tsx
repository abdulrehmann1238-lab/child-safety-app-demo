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
      title="Portal Configuration Settings"
      subtitle="Calibrate safety triggers, Face ID locks, geofence radius guidelines, and workspace administrators."
      category="Settings"
      icon={<Settings2 className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6">
          <h3 className="font-display font-bold text-sm text-sage-dark">Preferences & Locks</h3>
          
          <div className="space-y-4 text-xs font-sans font-medium">
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <span>Enable Face ID for SOS deactivation</span>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <span>Send weekly security summaries via email</span>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>

            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <span>SMS Alert bypass (Override silent/DND mode)</span>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>
          </div>
          <button onClick={() => alert('Settings Saved!')} className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white rounded-xl font-semibold text-xs cursor-pointer shadow-xs">
            Save Preferences
          </button>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
