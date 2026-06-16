"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldAlert, MessageSquare, MapPin, Settings2, Users, CreditCard, 
  UserCheck, Shield, ChevronRight, Play, Square, Volume2, Fingerprint,
  RotateCcw, Sparkles, Clock, Lock, ArrowRight, Eye, PhoneCall, AlertTriangle
} from "lucide-react";
import ChatDemo from "./ChatDemo";
import ExplainTool from "./ExplainTool";
import InteractiveMap from "./InteractiveMap";
import confetti from "canvas-confetti";

type AppScreen = 
  | "onboarding" 
  | "biometrics" 
  | "chat" 
  | "explain" 
  | "emergency" 
  | "map" 
  | "circle" 
  | "controls" 
  | "subscriptions"
  | "success";

export default function DeviceSimulator() {
  const [screen, setScreen] = useState<AppScreen>("onboarding");
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [age, setAge] = useState<number>(10);
  const [parentEmail, setParentEmail] = useState("");
  const [consentPin, setConsentPin] = useState("");
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);
  
  // Map simulation states
  const [childMoving, setChildMoving] = useState(false);
  const [mapAlertActive, setMapAlertActive] = useState(false);
  const [geofenceRadius, setGeofenceRadius] = useState(250);
  const [lastClickedPlace, setLastClickedPlace] = useState("San Francisco Base");

  // SOS States
  const [sosCountdown, setSosCountdown] = useState(3);
  const [sosActive, setSosActive] = useState(false);
  const [sosTimelineStep, setSosTimelineStep] = useState(0);

  // Subscriptions states
  const [selectedPlan, setSelectedPlan] = useState<"basic" | "premium">("premium");
  const [paying, setPaying] = useState(false);
  const [biometricPaying, setBiometricPaying] = useState(false);

  // SOS Countdown timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (screen === "emergency" && !sosActive && sosCountdown > 0) {
      interval = setInterval(() => {
        setSosCountdown((prev) => prev - 1);
      }, 1000);
    } else if (screen === "emergency" && !sosActive && sosCountdown === 0) {
      setSosActive(true);
      setMapAlertActive(true);
      // Advance SOS timeline step by step
      setTimeout(() => setSosTimelineStep(1), 1000);
      setTimeout(() => setSosTimelineStep(2), 2500);
      setTimeout(() => setSosTimelineStep(3), 4000);
      setTimeout(() => setSosTimelineStep(4), 5500);
    }
    return () => clearInterval(interval);
  }, [screen, sosCountdown, sosActive]);

  const triggerSOS = () => {
    setScreen("emergency");
    setSosCountdown(3);
    setSosActive(false);
    setSosTimelineStep(0);
  };

  const cancelSOS = () => {
    setScreen("chat");
    setSosCountdown(3);
    setSosActive(false);
    setMapAlertActive(false);
    setSosTimelineStep(0);
  };

  const handlePay = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setBiometricPaying(true);
    }, 1200);
  };

  const confirmBiometricPay = () => {
    setBiometricPaying(false);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#5E8C71", "#5A9EC9", "#FAF9F6", "#E37B69"]
    });
    setScreen("success");
  };

  return (
    <div className="flex flex-col lg:flex-row items-stretch justify-center gap-10 max-w-6xl w-full mx-auto px-4 py-8">
      
      {/* LEFT PANEL: Interactive Instructions & Flow Switching */}
      <div className="flex-1 flex flex-col justify-between space-y-6">
        <div>
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sage-light text-sage text-2xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Simulator</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-sage-dark tracking-tight leading-tight">
            Explore the Trust Buddy Ecosystem
          </h2>
          <p className="text-sm md:text-base text-sage-dark/70 mt-3 leading-relaxed">
            Click the buttons below to switch pages and trigger real-time features on the simulated iPhone frame. Experience user flows designed to reassure families and children.
          </p>
        </div>

        {/* Buttons List */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-3">
          {[
            { id: "onboarding", label: "Age Onboarding Gate", desc: "COPPA & Parent Consent Flow", icon: UserCheck, color: "text-sage" },
            { id: "chat", label: "Safety Messenger", desc: "Live Child/Parent chat stream", icon: MessageSquare, color: "text-sage" },
            { id: "emergency", label: "Emergency SOS", desc: "Cinematic alert response", icon: ShieldAlert, color: "text-coral" },
            { id: "map", label: "Realtime Map GPS", desc: "Geofences & active tracking", icon: MapPin, color: "text-sky" },
            { id: "circle", label: "Safety Circle", desc: "Manage check-ins & guardians", icon: Users, color: "text-teal" },
            { id: "subscriptions", label: "Payment Plans", desc: "Biometric purchase flow", icon: CreditCard, color: "text-sage" },
            { id: "controls", label: "Parental Limits", desc: "Allowed circles & boundaries", icon: Settings2, color: "text-sage-dark" },
          ].map((item) => {
            const Icon = item.icon;
            const isCurrent = 
              screen === item.id || 
              (item.id === "chat" && screen === "explain") ||
              (item.id === "emergency" && screen === "emergency") ||
              (item.id === "subscriptions" && screen === "success");

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === "emergency") triggerSOS();
                  else if (item.id === "onboarding") {
                    setOnboardingStep(1);
                    setScreen("onboarding");
                  } else setScreen(item.id as AppScreen);
                }}
                className={`p-3.5 text-left rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isCurrent 
                    ? "bg-white border-sage shadow-md scale-102" 
                    : "bg-white/40 border-sage-light/30 hover:border-sage/40 hover:bg-white/90"
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Icon className={`w-4 h-4 ${item.color}`} />
                  <span className="font-display font-semibold text-xs text-sage-dark">{item.label}</span>
                </div>
                <p className="text-3xs text-sage-dark/60 mt-1 font-medium leading-normal">{item.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Map Context Control Box (Visible when on map page) */}
        <AnimatePresence mode="wait">
          {screen === "map" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="bg-white border border-sage-light/30 p-4 rounded-2xl shadow-sm space-y-3"
            >
              <h4 className="font-display font-bold text-xs text-sage-dark flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-sky" />
                <span>GPS Simulation Controls</span>
              </h4>
              <p className="text-3xs text-sage-dark/70 leading-relaxed">
                Toggle walking motions to preview how the platform tracks children and verifies location boundaries in the background.
              </p>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setChildMoving(!childMoving)}
                  className={`px-3 py-1.5 rounded-lg text-2xs font-semibold flex items-center space-x-1 cursor-pointer transition-all ${
                    childMoving
                      ? "bg-sage text-white"
                      : "bg-sage-light/50 text-sage hover:bg-sage-light"
                  }`}
                >
                  {childMoving ? (
                    <>
                      <Square className="w-3 h-3 fill-current" />
                      <span>Stop Walking</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 fill-current" />
                      <span>Simulate Walking Route</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => setMapAlertActive(!mapAlertActive)}
                  className={`px-3 py-1.5 rounded-lg text-2xs font-semibold cursor-pointer transition-all ${
                    mapAlertActive
                      ? "bg-coral text-white"
                      : "bg-coral-light/50 text-coral hover:bg-coral-light"
                  }`}
                >
                  {mapAlertActive ? "Resolve Alert" : "Simulate Alert Boundary"}
                </button>
              </div>
              <div className="text-3xs text-sage-dark/50 italic border-t border-sage-light/20 pt-2 mt-1">
                Last Pinned Node: <span className="font-bold text-sage-dark">{lastClickedPlace}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Brand quote */}
        <div className="bg-cream-dark/40 border border-sage-light/20 p-4 rounded-2xl">
          <p className="text-xs text-sage-dark/80 italic font-sans leading-relaxed">
            "We wanted to build something that feels as secure as Apple, as warm and friendly as Headspace, and as critical as a seatbelt."
          </p>
          <span className="block text-2xs font-bold text-sage mt-2">— Trust Buddy Design Team</span>
        </div>
      </div>

      {/* RIGHT PANEL: iPhone Device Mockup Frame */}
      <div className="flex items-center justify-center">
        <div className="relative w-[340px] h-[670px] bg-slate-900 rounded-[50px] p-3 shadow-2xl border-4 border-slate-700/80">
          
          {/* Dynamic Speaker Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-6 bg-slate-900 rounded-b-2xl z-30 flex items-center justify-center space-x-1">
            <div className="w-10 h-1 bg-slate-800 rounded-full" />
            <div className="w-2.5 h-2.5 bg-slate-800 rounded-full border border-slate-700" />
          </div>

          {/* Screen Inner Wrapper */}
          <div className="relative w-full h-full bg-cream rounded-[40px] overflow-hidden flex flex-col pt-6 z-10 border border-cream-dark">
            
            {/* Top Phone Status Indicators */}
            <div className="absolute top-1 left-0 right-0 px-6 flex justify-between items-center text-3xs font-semibold text-sage-dark/60 z-20">
              <span>9:41 AM</span>
              <div className="flex items-center space-x-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M12 20h.01M8.5 16.5c3-3 7-3 10 0M5.5 13.5c4-4 9-4 13 0M2.5 10.5c6-6 13-6 19 0"/></svg>
                <div className="w-4 h-2 rounded-2xs border border-current flex p-0.5 items-center"><div className="w-2 h-full bg-current rounded-3xs" /></div>
              </div>
            </div>

            {/* Simulated Apps Router Window */}
            <div className="flex-1 w-full h-full flex flex-col relative overflow-hidden">
              <AnimatePresence mode="wait">
                
                {/* 1. Onboarding Gate Screen */}
                {screen === "onboarding" && (
                  <motion.div
                    key="onboarding"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="flex-1 flex flex-col justify-between p-6 bg-cream h-full"
                  >
                    {onboardingStep === 1 && (
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="text-center pt-8 space-y-4">
                          <div className="w-14 h-14 bg-sage-light rounded-2xl mx-auto flex items-center justify-center text-sage">
                            <Shield className="w-7 h-7" />
                          </div>
                          <h3 className="text-lg font-display font-semibold text-sage-dark">
                            Verify Your Age
                          </h3>
                          <p className="text-xs text-sage-dark/70 px-4 leading-relaxed">
                            Trust Buddy complies with child privacy standards. Please verify your age.
                          </p>
                          
                          {/* Age selector */}
                          <div className="pt-4 flex flex-col items-center">
                            <span className="text-4xl font-display font-bold text-sage">{age} years</span>
                            <input
                              type="range"
                              min="5"
                              max="18"
                              value={age}
                              onChange={(e) => setAge(parseInt(e.target.value))}
                              className="w-full h-1.5 bg-sage-light rounded-lg appearance-none cursor-pointer mt-4 accent-sage"
                            />
                            <div className="flex justify-between w-full text-3xs font-semibold text-sage-dark/50 mt-1">
                              <span>5 yo</span>
                              <span>18 yo</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => setOnboardingStep(2)}
                          className="w-full py-3 rounded-xl bg-sage hover:bg-sage-dark text-white font-semibold text-xs cursor-pointer shadow-md flex items-center justify-center space-x-1"
                        >
                          <span>Continue</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {onboardingStep === 2 && (
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="pt-6 space-y-4">
                          <span className="text-xs font-bold uppercase tracking-wider text-coral">Parent Consent</span>
                          <h3 className="text-lg font-display font-semibold text-sage-dark">
                            {age < 13 ? "Ask a Parent to Approve" : "Enter Guardian's Email"}
                          </h3>
                          <p className="text-xs text-sage-dark/70 leading-relaxed">
                            {age < 13 
                              ? "Because you're under 13, COPPA laws require a parent to consent before we set up your profile."
                              : "Provide your primary guardian's email to sync check-in channels."}
                          </p>

                          <div className="space-y-2 pt-2">
                            <label className="text-[10px] font-bold text-sage-dark/60 uppercase">Parent's Email</label>
                            <input
                              type="email"
                              placeholder="sarah.parent@example.com"
                              value={parentEmail}
                              onChange={(e) => setParentEmail(e.target.value)}
                              className="w-full px-3 py-2 bg-cream-dark/50 border border-sage-light/40 rounded-xl outline-hidden focus:border-sage text-xs text-sage-dark"
                            />
                          </div>
                        </div>

                        <button
                          onClick={() => setOnboardingStep(3)}
                          className="w-full py-3 rounded-xl bg-sage hover:bg-sage-dark text-white font-semibold text-xs cursor-pointer shadow-md"
                        >
                          Send Consent Code
                        </button>
                      </div>
                    )}

                    {onboardingStep === 3 && (
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="pt-6 space-y-4">
                          <div className="flex items-center space-x-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-sage-dark/60">Awaiting Consent PIN</span>
                          </div>
                          <h3 className="text-lg font-display font-semibold text-sage-dark">
                            Enter Consent Pin
                          </h3>
                          <p className="text-xs text-sage-dark/70 leading-relaxed">
                            We sent an approval code to your parent's email. Enter the 4-digit code to continue.
                          </p>

                          <div className="flex justify-center space-x-3 pt-4">
                            {[1, 2, 3, 4].map((index) => (
                              <input
                                key={index}
                                type="text"
                                maxLength={1}
                                placeholder="•"
                                className="w-10 h-12 text-center text-lg font-bold bg-white border border-sage-light rounded-xl outline-hidden focus:border-sage text-sage-dark shadow-xs"
                              />
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={() => setScreen("biometrics")}
                          className="w-full py-3 rounded-xl bg-sage hover:bg-sage-dark text-white font-semibold text-xs cursor-pointer shadow-md"
                        >
                          Approve Account Setup
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 2. Biometric Verification Simulation Page */}
                {screen === "biometrics" && (
                  <motion.div
                    key="biometrics"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col justify-between p-6 bg-cream h-full"
                  >
                    <div className="text-center pt-10 space-y-6">
                      <div className="w-20 h-20 rounded-full bg-sage/5 border border-sage/10 mx-auto flex items-center justify-center text-sage">
                        <Fingerprint className="w-10 h-10 animate-pulse" />
                      </div>
                      <h3 className="text-lg font-display font-semibold text-sage-dark">
                        Set Up Secure Face ID / Touch ID
                      </h3>
                      <p className="text-xs text-sage-dark/70 px-2 leading-relaxed">
                        To resolve active emergencies, we require a biometric lock to prevent accidental cancellation or tampering.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <button
                        onClick={() => {
                          setBiometricsEnabled(true);
                          setScreen("chat");
                        }}
                        className="w-full py-3 rounded-xl bg-sage hover:bg-sage-dark text-white font-semibold text-xs cursor-pointer shadow-md flex items-center justify-center space-x-2"
                      >
                        <Fingerprint className="w-4 h-4" />
                        <span>Enable Face ID</span>
                      </button>
                      <button
                        onClick={() => setScreen("chat")}
                        className="w-full py-2.5 rounded-xl border border-sage/20 text-sage hover:bg-sage-light/10 text-xs font-semibold cursor-pointer"
                      >
                        Skip For Now
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* 3. Messaging Chat Screen */}
                {screen === "chat" && (
                  <motion.div
                    key="chat"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col h-full"
                  >
                    <ChatDemo 
                      onTriggerEmergency={triggerSOS} 
                      onOpenExplain={() => setScreen("explain")} 
                    />
                  </motion.div>
                )}

                {/* 4. Explain Tool Screen */}
                {screen === "explain" && (
                  <motion.div
                    key="explain"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    className="flex-1 flex flex-col h-full"
                  >
                    <ExplainTool 
                      onClose={() => setScreen("chat")}
                      onComplete={(composedText) => {
                        setScreen("chat");
                      }}
                    />
                  </motion.div>
                )}

                {/* 5. Emergency SOS Flow Screen */}
                {screen === "emergency" && (
                  <motion.div
                    key="emergency"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col bg-coral-light/20 p-5 justify-between h-full"
                  >
                    {!sosActive ? (
                      // Stage 1: Countdown
                      <div className="flex-1 flex flex-col justify-between py-10">
                        <div className="text-center space-y-4">
                          <div className="w-16 h-16 bg-coral-light rounded-full mx-auto flex items-center justify-center text-coral animate-ping" style={{ animationDuration: "1.5s" }}>
                            <ShieldAlert className="w-8 h-8" />
                          </div>
                          <h3 className="text-xl font-display font-semibold text-coral">
                            Sending Safety Alert
                          </h3>
                          <p className="text-xs text-sage-dark/70 px-4 leading-relaxed">
                            Hold to trigger instantly, or wait {sosCountdown} seconds to auto-send to your circle.
                          </p>
                        </div>

                        <div className="flex flex-col items-center">
                          <span className="text-7xl font-display font-bold text-coral animate-pulse">{sosCountdown}</span>
                        </div>

                        <button
                          onClick={cancelSOS}
                          className="w-full py-3.5 rounded-xl border border-coral text-coral bg-white hover:bg-coral-light/20 text-xs font-semibold cursor-pointer shadow-sm transition-all"
                        >
                          Cancel / I am safe
                        </button>
                      </div>
                    ) : (
                      // Stage 2: Alert Sent and Interactive Responders
                      <div className="flex-1 flex flex-col justify-between py-2 space-y-4 overflow-y-auto max-h-[560px]">
                        <div className="bg-coral p-4 rounded-2xl text-white text-center space-y-1 shadow-md">
                          <div className="flex items-center justify-center space-x-1.5 animate-pulse">
                            <ShieldAlert className="w-5 h-5" />
                            <h4 className="font-display font-bold text-sm">EMERGENCY SOS ACTIVE</h4>
                          </div>
                          <p className="text-4xs uppercase tracking-widest font-semibold opacity-85">Live Location Transmitting</p>
                        </div>

                        {/* Interactive Timeline steps */}
                        <div className="bg-white border border-coral-light p-4 rounded-xl shadow-xs space-y-3">
                          <span className="text-3xs uppercase font-bold tracking-wider text-sage-dark/50">Alert Notification Timeline</span>
                          
                          <div className="space-y-2.5 text-xs font-sans">
                            <div className="flex items-center space-x-2 text-sage">
                              <UserCheck className="w-4 h-4" />
                              <span className="font-medium">GPS location pinned</span>
                            </div>
                            
                            {sosTimelineStep >= 1 && (
                              <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} className="flex items-center space-x-2 text-sage">
                                <UserCheck className="w-4 h-4" />
                                <span className="font-medium">Mother Sarah Notified (SMS/Push)</span>
                              </motion.div>
                            )}

                            {sosTimelineStep >= 2 && (
                              <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} className="flex items-center space-x-2 text-sage">
                                <UserCheck className="w-4 h-4" />
                                <span className="font-medium">Uncle Dave Alerted</span>
                              </motion.div>
                            )}

                            {sosTimelineStep >= 3 && (
                              <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} className="flex items-center space-x-2 text-sage">
                                <Clock className="w-4 h-4" />
                                <span className="font-semibold text-coral">Safety Logs Updated (Web Server)</span>
                              </motion.div>
                            )}

                            {sosTimelineStep >= 4 && (
                              <motion.div initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} className="flex items-center space-x-2 text-sky animate-pulse">
                                <PhoneCall className="w-4 h-4" />
                                <span className="font-bold">Guardian calling device...</span>
                              </motion.div>
                            )}
                          </div>
                        </div>

                        {/* Resolve Option */}
                        <button
                          onClick={cancelSOS}
                          className="w-full py-3 bg-white hover:bg-sage-light/20 text-coral border border-coral-light rounded-xl text-xs font-semibold cursor-pointer shadow-xs"
                        >
                          Deactivate Alert (Requires Fingerprint)
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 6. Geofence Maps Screen */}
                {screen === "map" && (
                  <motion.div
                    key="map"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col h-full relative"
                  >
                    <div className="absolute top-2 left-2 right-2 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-sage-light/30 shadow-md z-20">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-sage-dark">Leo's GPS tracker</span>
                        <span className={`px-2 py-0.5 rounded-full text-4xs font-bold uppercase ${childMoving ? "bg-sage/10 text-sage" : "bg-sage-light/50 text-sage-dark"}`}>
                          {childMoving ? "Moving" : "Idle"}
                        </span>
                      </div>
                    </div>

                    {/* Inject Map */}
                    <div className="w-full h-full">
                      <InteractiveMap 
                        childMoving={childMoving} 
                        alertActive={mapAlertActive} 
                        geofenceRadius={geofenceRadius}
                        onMarkerClick={(name) => setLastClickedPlace(name)}
                      />
                    </div>
                  </motion.div>
                )}

                {/* 7. Safety Circle Page */}
                {screen === "circle" && (
                  <motion.div
                    key="circle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col p-5 bg-cream space-y-4 h-full"
                  >
                    <div className="space-y-1">
                      <h3 className="text-lg font-display font-semibold text-sage-dark">
                        Safety Circle
                      </h3>
                      <p className="text-3xs text-sage-dark/60">
                        Primary contacts notified automatically during an SOS event.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="bg-white border border-sage-light/30 p-3 rounded-xl flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-sage-light flex items-center justify-center font-bold text-xs">👩</div>
                          <div>
                            <h4 className="text-xs font-semibold text-sage-dark">Sarah (Mom)</h4>
                            <p className="text-3xs text-sage/80 font-bold uppercase">Primary Owner</p>
                          </div>
                        </div>
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      </div>

                      <div className="bg-white border border-sage-light/30 p-3 rounded-xl flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-sky-light flex items-center justify-center font-bold text-xs">👨</div>
                          <div>
                            <h4 className="text-xs font-semibold text-sage-dark">Uncle Dave (Adult)</h4>
                            <p className="text-3xs text-sky font-bold uppercase">Backup Guardian</p>
                          </div>
                        </div>
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      </div>
                    </div>

                    {/* Check-ins Tracker */}
                    <div className="space-y-2 pt-2">
                      <h4 className="text-[10px] font-bold uppercase text-sage-dark/60 tracking-wider">Scheduled Check-ins</h4>
                      <div className="bg-white border border-sage-light/30 p-3 rounded-xl space-y-2.5 text-xs text-sage-dark">
                        <div className="flex justify-between items-center pb-2 border-b border-cream-dark">
                          <span>School Arrival</span>
                          <span className="text-sage font-bold flex items-center"><UserCheck className="w-3.5 h-3.5 mr-1" /> Verified</span>
                        </div>
                        <div className="flex justify-between items-center text-sage-dark/60">
                          <span>Park Crossing</span>
                          <span className="text-amber-500 font-semibold flex items-center"><Clock className="w-3.5 h-3.5 mr-1" /> Active</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 8. Parental Controls Page */}
                {screen === "controls" && (
                  <motion.div
                    key="controls"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col p-5 bg-cream space-y-4 h-full overflow-y-auto max-h-[560px]"
                  >
                    <div className="space-y-1">
                      <h3 className="text-lg font-display font-semibold text-sage-dark">
                        Parental Controls
                      </h3>
                      <p className="text-3xs text-sage-dark/60">
                        Adjust boundary triggers and security filters dynamically.
                      </p>
                    </div>

                    {/* Geofence radius slider */}
                    <div className="bg-white border border-sage-light/20 p-4 rounded-xl space-y-2">
                      <label className="text-[10px] font-bold text-sage-dark/60 uppercase block">Geofence Safe Zone Boundary</label>
                      <div className="flex justify-between text-xs font-bold text-sage">
                        <span>Radius Limit</span>
                        <span>{geofenceRadius} meters</span>
                      </div>
                      <input
                        type="range"
                        min="100"
                        max="800"
                        step="50"
                        value={geofenceRadius}
                        onChange={(e) => setGeofenceRadius(parseInt(e.target.value))}
                        className="w-full h-1 bg-sage-light rounded-lg appearance-none cursor-pointer accent-sage"
                      />
                    </div>

                    {/* Toggle settings */}
                    <div className="bg-white border border-sage-light/20 p-3 rounded-xl divide-y divide-cream-dark text-xs text-sage-dark">
                      <div className="flex justify-between py-2 items-center">
                        <div>
                          <p className="font-semibold">Restrict Incoming Calls</p>
                          <p className="text-4xs text-sage-dark/60">Only allow Safety Circle</p>
                        </div>
                        <input type="checkbox" defaultChecked className="accent-sage" />
                      </div>
                      <div className="flex justify-between py-2 items-center">
                        <div>
                          <p className="font-semibold">Weekly Route Analytics</p>
                          <p className="text-4xs text-sage-dark/60">Send reports via email</p>
                        </div>
                        <input type="checkbox" defaultChecked className="accent-sage" />
                      </div>
                      <div className="flex justify-between py-2 items-center">
                        <div>
                          <p className="font-semibold">High-Alert Audios</p>
                          <p className="text-4xs text-sage-dark/60">Record sound during SOS</p>
                        </div>
                        <input type="checkbox" defaultChecked className="accent-sage" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 9. Subscriptions Pricing Page */}
                {screen === "subscriptions" && (
                  <motion.div
                    key="subscriptions"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col p-5 bg-cream justify-between h-full"
                  >
                    <div className="space-y-3 pt-4">
                      <div className="text-center">
                        <span className="text-[10px] font-bold tracking-widest text-sage bg-sage-light px-2.5 py-0.5 rounded-full uppercase">Premium Guard</span>
                        <h3 className="text-lg font-display font-semibold text-sage-dark mt-1">
                          Protect Your Safety Circle
                        </h3>
                      </div>

                      {/* Cards selection */}
                      <div className="space-y-2.5">
                        <button
                          onClick={() => setSelectedPlan("basic")}
                          className={`w-full p-3 rounded-xl border text-left transition-all ${
                            selectedPlan === "basic" 
                              ? "bg-white border-sage shadow-xs" 
                              : "bg-white/40 border-sage-light/35"
                          }`}
                        >
                          <div className="flex justify-between text-xs font-semibold text-sage-dark">
                            <span>Basic Buddy</span>
                            <span>$7.99/mo</span>
                          </div>
                          <p className="text-4xs text-sage-dark/60 mt-1">Up to 2 guardians, real-time map checkins</p>
                        </button>

                        <button
                          onClick={() => setSelectedPlan("premium")}
                          className={`w-full p-3 rounded-xl border text-left transition-all ${
                            selectedPlan === "premium" 
                              ? "bg-white border-sage shadow-xs" 
                              : "bg-white/40 border-sage-light/35"
                          }`}
                        >
                          <div className="flex justify-between text-xs font-bold text-sage-dark">
                            <span className="flex items-center"><Sparkles className="w-3 h-3 text-sage mr-1" /> Premium Buddy</span>
                            <span>$12.99/mo</span>
                          </div>
                          <p className="text-4xs text-sage-dark/60 mt-1">Unlimited guardians, Biometric lock, Live timeline</p>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <button
                        onClick={handlePay}
                        disabled={paying}
                        className="w-full py-3 bg-black hover:bg-slate-900 text-white font-semibold rounded-xl text-xs flex items-center justify-center space-x-1 cursor-pointer disabled:opacity-50"
                      >
                        {paying ? (
                          <span>Processing...</span>
                        ) : (
                          <>
                            <CreditCard className="w-4 h-4" />
                            <span>Subscribe with Apple Pay</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Apple Pay Fingerprint Verification Overlay */}
                    <AnimatePresence>
                      {biometricPaying && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 bg-slate-900/90 backdrop-blur-xs flex flex-col justify-end p-6 z-40 rounded-[40px]"
                        >
                          <motion.div
                            initial={{ y: 50 }}
                            animate={{ y: 0 }}
                            exit={{ y: 50 }}
                            className="bg-white rounded-3xl p-5 space-y-6 text-center text-sage-dark"
                          >
                            <div className="flex justify-between items-center border-b border-cream-dark pb-3">
                              <span className="text-xs font-bold text-slate-400">Apple Pay</span>
                              <span className="text-xs font-semibold text-slate-800">Trust Buddy Inc</span>
                            </div>
                            
                            <div className="space-y-1">
                              <p className="text-[10px] text-slate-400 uppercase font-bold">Total Charge</p>
                              <p className="text-2xl font-display font-bold text-slate-800">
                                {selectedPlan === "basic" ? "$7.99" : "$12.99"}
                              </p>
                            </div>

                            <button
                              onClick={confirmBiometricPay}
                              className="w-20 h-20 rounded-full bg-sage-light hover:bg-sage/10 border-2 border-sage flex items-center justify-center mx-auto transition-all cursor-pointer hover:scale-105 active:scale-95"
                            >
                              <Fingerprint className="w-10 h-10 text-sage" />
                            </button>

                            <p className="text-3xs text-slate-400 font-semibold uppercase animate-pulse">
                              Tap Fingerprint Scanner to Confirm
                            </p>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}

                {/* 10. Subscription success screen */}
                {screen === "success" && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col justify-center items-center p-6 text-center bg-cream space-y-4 h-full"
                  >
                    <div className="w-16 h-16 rounded-full bg-sage-light flex items-center justify-center text-sage">
                      <UserCheck className="w-8 h-8" />
                    </div>
                    
                    <div className="space-y-1">
                      <h3 className="text-lg font-display font-semibold text-sage-dark">
                        Subscription Complete
                      </h3>
                      <p className="text-xs text-sage-dark/70 px-4 leading-relaxed">
                        Welcome to Trust Buddy Premium. Your Safety Circle is now armed.
                      </p>
                    </div>

                    <button
                      onClick={() => setScreen("chat")}
                      className="px-6 py-2.5 rounded-xl bg-sage hover:bg-sage-dark text-white font-semibold text-xs cursor-pointer shadow-md"
                    >
                      Back to Dashboard
                    </button>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Simulated iPhone Bottom Home Indicator Bar */}
            <div className="h-6 w-full flex items-center justify-center bg-white border-t border-cream-dark pb-2">
              <div className="w-32 h-1 bg-slate-400 rounded-full cursor-pointer hover:bg-slate-600 transition-colors" />
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
