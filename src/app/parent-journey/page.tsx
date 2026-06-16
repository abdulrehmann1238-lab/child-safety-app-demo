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
      title="A Parent's Peace of Mind"
      subtitle="Follow Sarah's monitoring flow, showing how notifications arrive clearly without triggering unnecessary panic."
      category="Parent Journey"
      icon={<Shield className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Sarah's Notification Stream</h3>
          
          <div className="space-y-3 font-sans">
            <div className="p-3 bg-sage-light/30 border border-sage-light/40 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-3xs text-sage font-bold uppercase tracking-wider">3:30 PM — Check-in Received</span>
                <p className="text-xs text-sage-dark font-medium mt-0.5">👦 Leo checked in at "Oakridge Elementary school gates"</p>
              </div>
              <span className="text-[10px] text-sage-dark/50 font-bold">1s ago</span>
            </div>
            
            <div className="p-3 bg-sky-light/30 border border-sky-light/40 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-3xs text-sky font-bold uppercase tracking-wider">3:42 PM — Path Progress Update</span>
                <p className="text-xs text-sage-dark font-medium mt-0.5">📍 Leo verified walking on "Sage street route"</p>
              </div>
              <span className="text-[10px] text-sage-dark/50 font-bold">12m ago</span>
            </div>
            
            <div className="p-3 bg-coral-light/20 border border-coral/20 rounded-xl flex items-center justify-between animate-pulse">
              <div>
                <span className="text-3xs text-coral font-bold uppercase tracking-wider">3:52 PM — Help Me Explain Msg</span>
                <p className="text-xs text-sage-dark font-medium mt-0.5">🤝 Msg: "Hi Mom, feeling uncomfortable at park. My ride is delayed."</p>
              </div>
              <span className="text-[10px] text-coral font-bold">New</span>
            </div>
          </div>
          <div className="text-center pt-2">
            <Link href="/admin" className="px-5 py-2.5 bg-sage hover:bg-sage-dark text-white rounded-xl text-xs font-semibold shadow-xs">
              Go to Parent Dashboard
            </Link>
          </div>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
