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
      title="Subscription & Licensing Management"
      subtitle="Sync payment methods, switch subscription tiers, and review detailed invoice history."
      category="Subscription management"
      icon={<CreditCard className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6">
          <div className="flex justify-between items-center border-b border-cream-dark pb-4">
            <div>
              <span className="text-3xs text-sky font-bold uppercase tracking-wider">Current Tier</span>
              <h4 className="text-lg font-display font-bold text-sage-dark">Premium Guard Plan</h4>
            </div>
            <span className="px-3 py-1 bg-sage-light text-sage rounded-full text-xs font-bold">$12.99 / mo</span>
          </div>

          <div className="space-y-3 text-xs font-sans font-medium">
            <span className="text-[10px] text-sage-dark/50 uppercase block font-bold">Billing logs</span>
            <div className="flex justify-between py-1 border-b border-cream-dark">
              <span>June 2026 Invoice #0192</span>
              <span className="text-sage-dark/60 font-semibold">$12.99 (Paid)</span>
            </div>
            <div className="flex justify-between py-1">
              <span>May 2026 Invoice #0171</span>
              <span className="text-sage-dark/60 font-semibold">$12.99 (Paid)</span>
            </div>
          </div>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
