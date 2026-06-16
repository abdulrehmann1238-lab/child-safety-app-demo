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
      title="Application Interface Showcase"
      subtitle="See the high-fidelity UI layout for parents, child safety check-ins, and geofence maps."
      category="Screens Showcase"
      icon={<Sparkles className="w-3.5 h-3.5" />}
    >
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { name: "Safety Chat", emoji: "💬", desc: "Warm, large font chat streams with shortcuts" },
          { name: "Live Map", emoji: "🗺️", desc: "Safe boundary geofence indicators" },
          { name: "SOS countdown", emoji: "🚨", desc: "Cinematic alert response timeline" },
          { name: "Explain Wizard", emoji: "🤝", desc: "Guided emoji communication panel" }
        ].map((screen, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-4 rounded-2xl text-center space-y-2 shadow-2xs">
            <span className="text-3xl block">{screen.emoji}</span>
            <h4 className="font-semibold text-xs text-sage-dark">{screen.name}</h4>
            <p className="text-4xs text-sage-dark/60 font-semibold">{screen.desc}</p>
          </div>
        ))}
      </div>
    
    </ShowcasePage>
  );
}
