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
      title="Kids Safety Corner"
      subtitle="Fun illustrations, friendly tips, and interactive games showing kids how to check-in and stay safe."
      category="Kids Resources"
      icon={<Smile className="w-3.5 h-3.5" />}
    >
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Meet Buddy!", emoji: "🐶", desc: "Buddy the safety pup is here to show you how to tap check-in when school ends." },
          { title: "Interactive Path Game", emoji: "🌳", desc: "Play our walking path simulator game. Earn badges for checking in safely." },
          { title: "The Power of Emojis", emoji: "🤝", desc: "Learn how to use quick emoji prompts to build reassurance messages for parents." }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-6 rounded-2xl shadow-2xs text-center space-y-4 cursor-pointer hover:scale-102 transition-all">
            <span className="text-4xl block">{item.emoji}</span>
            <h4 className="font-display font-bold text-sm text-sage-dark">{item.title}</h4>
            <p className="text-3xs text-sage-dark/65 font-semibold leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    
    </ShowcasePage>
  );
}
