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
      title="Interactive Live GPS Map"
      subtitle="Test our geofence mapping. Press walking routes and observe coordinate locking indicators."
      category="GPS Location sharing"
      icon={<MapPin className="w-3.5 h-3.5" />}
    >
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 h-[450px]">
          <InteractiveMap childMoving={true} alertActive={false} geofenceRadius={250} />
        </div>
        <div className="bg-white border border-sage-light/20 p-5 rounded-2xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Simulated Paths</h3>
          <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
            Children's phones track paths relative to defined 'Safe Zones'. If coordinates drift outside boundary limits, SMS prompts alert parent monitors within 2 seconds.
          </p>
          <div className="bg-cream p-3 rounded-xl space-y-2 text-2xs font-sans text-sage-dark">
            <div className="flex justify-between font-semibold">
              <span>GPS System status</span>
              <span className="text-sage">Online</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Active Boundary</span>
              <span>250 meters</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Leaflet Tile server</span>
              <span>Synced</span>
            </div>
          </div>
        </div>
      </div>
    
    </ShowcasePage>
  );
}
