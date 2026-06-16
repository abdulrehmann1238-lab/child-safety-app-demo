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
      title="Family Success Chronicles"
      subtitle="Real stories where Trust Buddy safety timelines, geofences, and chats successfully resolved childhood path delays."
      category="Success Stories"
      icon={<Shield className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-2xl mx-auto space-y-6">
        {[
          { title: "Resolving a Delayed School Bus Incident", date: "April 2026", desc: "When Leo's school bus had a flat tire, he tapped 'Help Me Explain' from the bus seat. Within 5 seconds, Sarah knew the bus location, the delay explanation, and was able to coordinate pick-up instantly without Leo panicking." },
          { title: "Verifying Safe Paths in the Rain", date: "May 2026", desc: "During heavy rain, Arthur took a slightly different paved route home to avoid mud. The geofence boundary adjusted safely using our dynamic routes tracking, updating the parent console cleanly without false emergency triggers." }
        ].map((story, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-3">
            <span className="text-[10px] font-bold text-sage bg-sage-light px-2.5 py-0.5 rounded-full uppercase">{story.date}</span>
            <h4 className="font-display font-bold text-sm text-sage-dark">{story.title}</h4>
            <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">{story.desc}</p>
          </div>
        ))}
      </div>
    
    </ShowcasePage>
  );
}
