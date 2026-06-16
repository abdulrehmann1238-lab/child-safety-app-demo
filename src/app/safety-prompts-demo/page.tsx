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
      title="Safety Prompt Shortcuts"
      subtitle="Custom action sheets displayed inside the child chat console for quick status transmissions."
      category="Safety Prompts"
      icon={<Sparkles className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Active Child Buttons</h3>
          <p className="text-xs text-sage-dark/70 font-medium leading-relaxed">
            By avoiding typing during uncomfortable moments, kids simply tap predefined anchors to send structured replies.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              { title: "🌳 Checked In at School", desc: "Checked in safely at: Oakridge school gates" },
              { title: "📍 Send My GPS Coords", desc: "Coordinates shared via AES-256 chat" },
              { title: "🤝 Help Me Explain", desc: "Open emoji wizard guided helper sheet" },
              { title: "🚨 Hold SOS (3s)", desc: "Triggers priority alert ring for Sarah & Dave" }
            ].map((prompt, idx) => (
              <button key={idx} className="p-3 bg-cream hover:bg-sage-light/25 border border-sage-light/30 rounded-xl text-left transition-all hover:scale-102 cursor-pointer">
                <span className="font-bold text-xs text-sage-dark block">{prompt.title}</span>
                <span className="text-3xs text-sage-dark/50 block font-semibold mt-0.5">{prompt.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
