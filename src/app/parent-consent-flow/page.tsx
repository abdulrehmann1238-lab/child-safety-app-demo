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
      title="Verifiable Parental Consent Code"
      subtitle="Submit parent verification email codes to approve and activate the child's secure chat log."
      category="Parent Consent"
      icon={<Shield className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6 text-center">
        <h3 className="font-display font-bold text-sm text-sage-dark">Enter Consent PIN</h3>
        <p className="text-xs text-sage-dark/70 leading-relaxed font-semibold">We emailed an approval code to your parent. Enter the code below.</p>
        
        <div className="flex justify-center gap-3 py-4">
          {[1,2,3,4].map((i) => (
            <input key={i} type="text" maxLength={1} placeholder="•" className="w-10 h-12 text-center text-lg font-bold border border-sage-light rounded-xl outline-hidden focus:border-sage shadow-2xs" />
          ))}
        </div>
        
        <button onClick={() => alert('PIN Approved!')} className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white font-semibold rounded-xl text-xs cursor-pointer shadow-xs">
          Approve Account Activation
        </button>
      </div>
    
    </ShowcasePage>
  );
}
