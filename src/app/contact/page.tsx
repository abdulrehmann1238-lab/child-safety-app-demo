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
      title="Reach Out to Our Safety Advisors"
      subtitle="Have questions about implementing Trust Buddy in your school district or family circle? Contact us."
      category="Contact Us"
      icon={<Users className="w-3.5 h-3.5" />}
    >
      
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6">
        <h3 className="font-display font-bold text-sm text-sage-dark text-center">Send a Secure Signal</h3>
        
        <form className="space-y-4 text-xs font-sans" onSubmit={(e) => { e.preventDefault(); alert('Signal Sent Successfully!'); }}>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-sage-dark/60 uppercase">Full Name</label>
            <input type="text" placeholder="Sarah Jenkins" className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" required />
          </div>
          
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-sage-dark/60 uppercase">Email Address</label>
            <input type="email" placeholder="sarah.parent@example.com" className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" required />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-sage-dark/60 uppercase">Your Message</label>
            <textarea placeholder="Tell us how we can help your family..." rows={3} className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" required></textarea>
          </div>
          
          <button type="submit" className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white font-semibold rounded-xl text-xs cursor-pointer shadow-xs transition-transform">
            Submit Message
          </button>
        </form>
      </div>
    
    </ShowcasePage>
  );
}
