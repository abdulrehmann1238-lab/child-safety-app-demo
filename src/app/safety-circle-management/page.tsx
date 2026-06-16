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
      title="Safety Circle Management"
      subtitle="Invite backing responders, sync guardian contact nodes, and specify phone call permissions."
      category="Safety Circle"
      icon={<Users className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Safety Circle Contacts</h3>
          
          <div className="space-y-3 font-sans font-medium">
            <div className="p-3 bg-cream border border-sage-light/20 rounded-xl flex justify-between items-center">
              <div className="flex items-center space-x-2 text-xs">
                <span>👩</span>
                <span className="font-semibold text-sage-dark">Sarah Jenkins (Mom)</span>
              </div>
              <span className="text-3xs text-sage font-bold uppercase">Primary</span>
            </div>
            
            <div className="p-3 bg-cream border border-sage-light/20 rounded-xl flex justify-between items-center">
              <div className="flex items-center space-x-2 text-xs">
                <span>👨</span>
                <span className="font-semibold text-sage-dark">Uncle Dave (Adult Contact)</span>
              </div>
              <span className="text-3xs text-sky font-bold uppercase">Secondary</span>
            </div>
          </div>

          <button onClick={() => alert('Invite Sent!')} className="w-full py-2.5 border border-dashed border-sage-light text-sage hover:bg-sage-light/10 rounded-xl text-xs font-semibold cursor-pointer transition-all">
            + Invite Backup Guardian
          </button>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
