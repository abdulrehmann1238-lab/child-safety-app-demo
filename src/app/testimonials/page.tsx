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
      title="Stories from Reassured Parents"
      subtitle="Read feedback from families who rely on Trust Buddy to cultivate confidence and security."
      category="Testimonials"
      icon={<Users className="w-3.5 h-3.5" />}
    >
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { text: "Trust Buddy completely changed our afternoons. Leo feels grown-up checking in, and we get verified path updates without constantly checking coordinates.", author: "Sarah Jenkins", role: "Mother of Leo, 10" },
          { text: "The Explain tool helped Arthur write a quick message when school gates were locked. No panic, just a clear, reassuring text message.", author: "David Vance", role: "Father of Arthur, 8" }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-6 rounded-2xl shadow-2xs space-y-4">
            <p className="text-xs text-sage-dark/75 italic leading-relaxed font-semibold">"{item.text}"</p>
            <div>
              <span className="block font-bold text-xs text-sage-dark">{item.author}</span>
              <span className="block text-3xs text-sage-dark/50">{item.role}</span>
            </div>
          </div>
        ))}
      </div>
    
    </ShowcasePage>
  );
}
