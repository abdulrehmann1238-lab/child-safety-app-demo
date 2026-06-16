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
      title="Emergency Timeline Audit Logs"
      subtitle="Review high-priority security logs created during alert triggers, syncing coordinates and parent callbacks."
      category="Timeline logs"
      icon={<Clock className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Verifiable Incident Log</h3>
          
          <div className="space-y-4 text-xs font-sans">
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-coral">[SOS alert triggered]</p>
                <p className="text-3xs text-sage-dark/50">Leo pressed emergency button via phone</p>
              </div>
              <span className="text-[10px] text-sage-dark/50 font-bold">15:52:01</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">Parent notified (SMS Gateway response code 200)</p>
                <p className="text-3xs text-sage-dark/50">Message dispatched to Sarah Jenkins</p>
              </div>
              <span className="text-[10px] text-sage-dark/50 font-bold">15:52:03</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">Secondary Circle backup alert bubble</p>
                <p className="text-3xs text-sage-dark/50">SMS dispatched to Uncle Dave</p>
              </div>
              <span className="text-[10px] text-sage-dark/50 font-bold">15:52:15</span>
            </div>
          </div>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
