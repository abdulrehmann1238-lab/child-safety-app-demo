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
      title="Simple, Heartfelt Pricing Plans"
      subtitle="Protect your family circle with our transparent subscription tiers. No contracts, cancel anytime."
      category="Subscription Plans"
      icon={<CreditCard className="w-3.5 h-3.5" />}
    >
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
        <div className="bg-white p-6 rounded-3xl border border-sage-light/30 shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-sage bg-sage-light px-2.5 py-0.5 rounded-full uppercase">Basic Buddy</span>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold font-display text-sage-dark">$7.99</span>
              <span className="text-xs text-sage-dark/60 font-semibold ml-1">/ mo</span>
            </div>
            <ul className="space-y-2 text-xs text-sage-dark/80 font-medium">
              <li>✓ Up to 2 guardians in circle</li>
              <li>✓ Real-time Geofence monitoring</li>
              <li>✓ End-to-end chat security</li>
              <li>✓ Basic Help Me Explain wizard</li>
            </ul>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-sage-light/50 text-sage font-semibold text-xs cursor-pointer">
            Select Plan
          </button>
        </div>

        <div className="bg-white p-6 rounded-3xl border-2 border-sage shadow-md flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-sky bg-sky-light px-2.5 py-0.5 rounded-full uppercase">Premium Guard</span>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold font-display text-sage-dark">$12.99</span>
              <span className="text-xs text-sage-dark/60 font-semibold ml-1">/ mo</span>
            </div>
            <ul className="space-y-2 text-xs text-sage-dark/85 font-semibold">
              <li>✓ Unlimited guardian circles</li>
              <li>✓ Advanced geofencing boundaries</li>
              <li>✓ Biometrics Face ID lock</li>
              <li>✓ Detailed SOS timelines & logs</li>
            </ul>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-sage text-white font-semibold text-xs cursor-pointer shadow-sm">
            Select Premium
          </button>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
