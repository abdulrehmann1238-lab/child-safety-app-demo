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
      title="The Role of the Trusted Adult"
      subtitle="How Uncle Dave steps in during high-priority alerts to act as an immediate responder and backup guide."
      category="Trusted Adult Journey"
      icon={<Users className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Backup Responder Playbook</h3>
          <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
            When parents are in meetings or lack network signals, Trust Buddy automatically bubbles up priority SMS triggers to the Secondary Safety Circle.
          </p>
          
          <div className="border border-cream-dark rounded-xl p-4 divide-y divide-cream-dark text-xs font-sans">
            <div className="py-2.5 flex justify-between items-center">
              <span>Receive alert message bypass (SMS/Ring)</span>
              <span className="text-sage font-bold">Active</span>
            </div>
            <div className="py-2.5 flex justify-between items-center">
              <span>View live route coordinates shared by child</span>
              <span className="text-sage font-bold">Ready</span>
            </div>
            <div className="py-2.5 flex justify-between items-center">
              <span>Establish instant phone-bridge callback line</span>
              <span className="text-sage font-bold">Synced</span>
            </div>
          </div>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
