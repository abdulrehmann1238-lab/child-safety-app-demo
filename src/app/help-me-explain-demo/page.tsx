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
      title="Help Me Explain Wizard"
      subtitle="Interact with our guided emoji question tool. Help children translate uncomfortable feelings into calm messages."
      category="Explain Tool"
      icon={<Compass className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-md mx-auto">
        <ExplainTool onComplete={() => {}} onClose={() => {}} />
      </div>
    
    </ShowcasePage>
  );
}
