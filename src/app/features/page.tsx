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
      title="Ecosystem Security Features"
      subtitle="Explore the modern technologies keeping children safe, from geofence triggers to localized AES-256 chat streaming."
      category="Features"
      icon={<Sparkles className="w-3.5 h-3.5" />}
    >
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Safe Boundary Geofencing", desc: "Allows parents to draw active radii on Leaflet maps. Get automated notifications when paths change.", icon: "MapPin", bg: "bg-sky-light/50", color: "text-sky" },
          { title: "Help Me Explain Wizard", desc: "Interactive prompt helper converting uncomfortable feelings into clear status messages.", icon: "Compass", bg: "bg-coral-light/50", color: "text-coral" },
          { title: "End-to-End Encryption", desc: "Secure WebSocket channels. Nobody, not even Trust Buddy engineers, can read your family chats.", icon: "Lock", bg: "bg-sage-light", color: "text-sage" },
          { title: "Biometric SOS Override", desc: "Canceling an emergency countdown requires Face ID checkmarks to prevent unauthorized deactivations.", icon: "UserCheck", bg: "bg-teal-light", color: "text-teal" },
          { title: "Automatic Timelines", desc: "Keeps a clear log of location updates and responder contacts for 7 days before total system wipe.", icon: "Clock", bg: "bg-cream-dark", color: "text-sage-dark" },
          { title: "Zero Ads Tracking", desc: "No cookies or telemetry trackers installed on child profiles. Fully COPPA compliant.", icon: "Shield", bg: "bg-emerald-50", color: "text-emerald-600" }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-5 rounded-2xl shadow-2xs space-y-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.bg} ${item.color}`}>
              <span className="text-sm">✓</span>
            </div>
            <h4 className="font-display font-bold text-xs text-sage-dark">{item.title}</h4>
            <p className="text-3xs text-sage-dark/60 leading-relaxed font-medium">{item.desc}</p>
          </div>
        ))}
      </div>
    
    </ShowcasePage>
  );
}
