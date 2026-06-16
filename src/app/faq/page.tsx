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
      title="Frequently Asked Questions"
      subtitle="Answers to questions regarding location tracking privacy, geofence setup, and COPPA consent."
      category="FAQ"
      icon={<Compass className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-2xl mx-auto space-y-4 font-sans">
        {[
          { q: "Do you store child location history forever?", a: "No. All GPS coordinates and check-in timeline histories are stored securely using AES keys, and are automatically purged from our production servers after 7 days." },
          { q: "How do you check for parental consent?", a: "We require verified parental consent during account setup by mailing an authorization PIN to the parent's email. Account activation is locked until this PIN is inputted." },
          { q: "Can we use the app without real GPS?", a: "Yes. In the sandbox/demo framework, you can simulate walking paths using open-source OpenStreetMap layers without sharing actual coordinates." }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-4 rounded-xl shadow-2xs space-y-2">
            <h4 className="font-display font-semibold text-xs text-sage-dark">{item.q}</h4>
            <p className="text-3xs text-sage-dark/65 font-semibold leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    
    </ShowcasePage>
  );
}
