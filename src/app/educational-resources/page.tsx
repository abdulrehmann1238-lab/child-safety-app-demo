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
      title="Safety Guides & Parent Resources"
      subtitle="Browse articles from child psychologists and safety coordinators on teaching digital boundaries and building trust."
      category="Parent Guides"
      icon={<BookOpen className="w-3.5 h-3.5" />}
    >
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Building Trust, Not Surveillance", author: "Dr. Amanda Vance", readTime: "5 min read", desc: "Understanding the psychological impact of children tracking systems on relationship dynamics." },
          { title: "Teaching Safety Boundaries", author: "Chief Daniel Craig", readTime: "7 min read", desc: "Actionable routines to practice walking paths safely and using safety tools in crisis situations." },
          { title: "Conversations on Consent", author: "Clara Templeton, LMSW", readTime: "4 min read", desc: "Helping kids set personal boundaries online and offline with confidence and safety." }
        ].map((article, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-5 rounded-2xl shadow-2xs space-y-4">
            <span className="text-[10px] font-bold text-sage bg-sage-light px-2.5 py-0.5 rounded-full uppercase">{article.readTime}</span>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-sm text-sage-dark leading-snug">{article.title}</h4>
              <span className="block text-3xs text-sage font-semibold">By {article.author}</span>
            </div>
            <p className="text-3xs text-sage-dark/60 leading-relaxed font-medium">{article.desc}</p>
          </div>
        ))}
      </div>
    
    </ShowcasePage>
  );
}
