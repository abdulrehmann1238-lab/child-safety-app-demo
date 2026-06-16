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
      title="Safety Messenger Prototype"
      subtitle="Try our end-to-end encrypted messaging stream. Switch views between child, parent, and trusted adult."
      category="Messaging Demo"
      icon={<MessageSquare className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-md mx-auto h-[600px] flex flex-col justify-stretch">
        <ChatDemo />
      </div>
    
    </ShowcasePage>
  );
}
