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
      title="Guardian Profile Details"
      subtitle="Update your contact credentials, primary notifications email, and fallback phone numbers."
      category="Profile"
      icon={<Users className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6">
        <h3 className="font-display font-bold text-sm text-sage-dark text-center">Edit Credentials</h3>
        
        <form className="space-y-4 text-xs font-sans font-semibold" onSubmit={(e) => { e.preventDefault(); alert('Profile Saved!'); }}>
          <div className="space-y-1">
            <label className="text-[10px] uppercase text-sage-dark/60 block">Guardian Name</label>
            <input type="text" defaultValue="Sarah Jenkins" className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" />
          </div>
          
          <div className="space-y-1">
            <label className="text-[10px] uppercase text-sage-dark/60 block">Email Address</label>
            <input type="email" defaultValue="sarah.parent@example.com" className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase text-sage-dark/60 block">Phone Number</label>
            <input type="tel" defaultValue="+1 (555) 019-2834" className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" />
          </div>

          <button type="submit" className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white rounded-xl text-xs font-semibold cursor-pointer shadow-xs">
            Update Profile
          </button>
        </form>
      </div>
    
    </ShowcasePage>
  );
}
