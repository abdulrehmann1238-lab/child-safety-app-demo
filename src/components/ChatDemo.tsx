"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MapPin, Mic, Image as ImageIcon, Check, CheckCheck, ShieldAlert, CheckCircle2 } from "lucide-react";

interface Message {
  id: string;
  sender: "child" | "parent" | "adult";
  text?: string;
  timestamp: string;
  status: "sent" | "delivered" | "read";
  attachment?: {
    type: "location" | "photo" | "voice";
    value?: string;
    duration?: string;
  };
}

interface ChatDemoProps {
  onTriggerEmergency?: () => void;
  onOpenExplain?: () => void;
}

export default function ChatDemo({ onTriggerEmergency, onOpenExplain }: ChatDemoProps) {
  // Current view: child (Leo), parent (Sarah), or trusted adult (Uncle Dave)
  const [activePersona, setActivePersona] = useState<"child" | "parent" | "adult">("child");
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initial messages
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "parent",
      text: "Hi Leo, did school finish yet? 🎒",
      timestamp: "3:40 PM",
      status: "read",
    },
    {
      id: "2",
      sender: "child",
      text: "Yes Mom! Walking out of the gates now. Heading home on the sage path.",
      timestamp: "3:41 PM",
      status: "read",
    },
    {
      id: "3",
      sender: "child",
      timestamp: "3:41 PM",
      status: "read",
      attachment: {
        type: "location",
        value: "Oakridge Elementary Gates",
      },
    },
    {
      id: "4",
      sender: "parent",
      text: "Wonderful, please send a check-in when you pass the park crossing.",
      timestamp: "3:42 PM",
      status: "read",
    },
    {
      id: "5",
      sender: "child",
      timestamp: "3:45 PM",
      status: "read",
      attachment: {
        type: "voice",
        duration: "0:08",
      },
    },
  ]);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string, customAttachment?: any) => {
    const text = textToSend ?? inputText;
    if (!text && !customAttachment) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: activePersona,
      text: text || undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "sent",
      attachment: customAttachment,
    };

    setMessages((prev) => [...prev, newMessage]);
    if (!textToSend) setInputText("");

    // Simulate delivery statuses
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) => (msg.id === newMessage.id ? { ...msg, status: "delivered" } : msg))
      );
    }, 800);

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) => (msg.id === newMessage.id ? { ...msg, status: "read" } : msg))
      );
      
      // Trigger reply from another persona after reading
      triggerAutoReply(newMessage);
    }, 1500);
  };

  const triggerAutoReply = (lastMsg: Message) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let replyText = "";
      let sender: "child" | "parent" | "adult" = "parent";

      if (lastMsg.sender === "child") {
        if (activePersona === "child") {
          sender = "parent";
          replyText = "Got it! Keep an eye on your check-in timer. Love you. ❤️";
        }
      } else if (lastMsg.sender === "parent") {
        sender = "child";
        replyText = "Okay Mom, I'm walking fast! Almost at the park. 🚶‍♂️";
      } else {
        sender = "child";
        replyText = "Hey Uncle Dave! Thanks for checking in. I feel safe!";
      }

      const replyMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender,
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        status: "read",
      };

      setMessages((prev) => [...prev, replyMessage]);
    }, 2500);
  };

  const handleQuickPrompt = (type: string) => {
    if (type === "location") {
      handleSend(undefined, {
        type: "location",
        value: "37.7749° N, 122.4194° W (Near Safe Route)",
      });
    } else if (type === "checkin") {
      handleSend("Checked in safely at: Central Park Crossing 🌳", undefined);
    } else if (type === "explain") {
      onOpenExplain?.();
    } else if (type === "sos") {
      onTriggerEmergency?.();
    }
  };

  return (
    <div className="flex flex-col h-full bg-cream border border-sage-light/30 rounded-2xl shadow-xl overflow-hidden">
      
      {/* Header & Role Switcher */}
      <div className="bg-white border-b border-sage-light/30 px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-sage-light flex items-center justify-center font-display font-bold text-sage">
            {activePersona === "child" ? "👦" : activePersona === "parent" ? "👩" : "👨"}
          </div>
          <div>
            <h3 className="font-display font-semibold text-sm text-sage-dark">
              {activePersona === "child" ? "Leo (Child)" : activePersona === "parent" ? "Sarah (Mom)" : "Uncle Dave (Trusted Adult)"}
            </h3>
            <p className="text-3xs tracking-wider uppercase text-sage/70 font-semibold">
              Live Safe Session
            </p>
          </div>
        </div>

        {/* Persona Switcher Selector */}
        <div className="flex bg-cream-dark/60 p-0.5 rounded-lg border border-sage-light/40 text-xs">
          <button
            onClick={() => setActivePersona("child")}
            className={`px-3 py-1 rounded-md font-medium transition-all cursor-pointer ${
              activePersona === "child" ? "bg-white text-sage-dark shadow-xs" : "text-sage-dark/60 hover:text-sage-dark"
            }`}
          >
            Child View
          </button>
          <button
            onClick={() => setActivePersona("parent")}
            className={`px-3 py-1 rounded-md font-medium transition-all cursor-pointer ${
              activePersona === "parent" ? "bg-white text-sage-dark shadow-xs" : "text-sage-dark/60 hover:text-sage-dark"
            }`}
          >
            Parent
          </button>
          <button
            onClick={() => setActivePersona("adult")}
            className={`px-3 py-1 rounded-md font-medium transition-all cursor-pointer ${
              activePersona === "adult" ? "bg-white text-sage-dark shadow-xs" : "text-sage-dark/60 hover:text-sage-dark"
            }`}
          >
            Adult
          </button>
        </div>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[380px]">
        {messages.map((msg) => {
          // Determine if current message is sent by the active view perspective
          const isMe = msg.sender === activePersona;

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${isMe ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-xs text-sm ${
                  isMe
                    ? "bg-sage text-white rounded-br-2xs"
                    : "bg-white border border-sage-light/30 text-sage-dark rounded-bl-2xs"
                }`}
              >
                {/* Regular Text */}
                {msg.text && <p className="leading-relaxed font-sans">{msg.text}</p>}

                {/* Location Attachment Card */}
                {msg.attachment?.type === "location" && (
                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-2 text-xs font-semibold">
                      <MapPin className={`w-4 h-4 ${isMe ? "text-white" : "text-sage"}`} />
                      <span>Shared Location</span>
                    </div>
                    <div className={`rounded-xl p-3 text-xs ${isMe ? "bg-white/10" : "bg-sage-light/40"}`}>
                      <p className="font-semibold">{msg.attachment.value}</p>
                      <span className="opacity-75 block text-[10px] mt-1">Mock GPS Anchor verified</span>
                    </div>
                  </div>
                )}

                {/* Voice Note Attachment Card */}
                {msg.attachment?.type === "voice" && (
                  <div className="flex items-center space-x-3 py-1">
                    <button className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isMe ? "bg-white/20 text-white" : "bg-sage-light text-sage"
                    } hover:scale-105 transition-all`}>
                      <Mic className="w-4 h-4" />
                    </button>
                    {/* Visualizer Waveform */}
                    <div className="flex items-end space-x-0.5 h-6 w-24">
                      {[30, 60, 45, 90, 75, 40, 60, 80, 50, 70, 30].map((h, i) => (
                        <div
                          key={i}
                          className={`w-1 rounded-t-sm ${isMe ? "bg-white" : "bg-sage"}`}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <span className="text-3xs font-semibold opacity-80">{msg.attachment.duration}</span>
                  </div>
                )}

                {/* Status Bar */}
                <div className="flex items-center justify-end space-x-1 mt-1 opacity-70 text-[9px]">
                  <span>{msg.timestamp}</span>
                  {isMe && (
                    <span>
                      {msg.status === "sent" ? (
                        <Check className="w-3 h-3" />
                      ) : msg.status === "delivered" ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        <CheckCheck className="w-3 h-3 text-sky-light" />
                      )}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-white border border-sage-light/30 rounded-2xl rounded-bl-2xs px-4 py-3 shadow-xs">
              <div className="flex space-x-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-sage"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Safety Prompt Shortcuts (Visible depending on context) */}
      <div className="px-4 py-2 bg-cream-dark/30 border-t border-sage-light/20 flex flex-wrap gap-1.5">
        {activePersona === "child" ? (
          <>
            <button
              onClick={() => handleQuickPrompt("checkin")}
              className="px-2.5 py-1.5 rounded-full bg-white hover:bg-sage-light/30 border border-sage-light/40 text-[11px] font-sans font-medium text-sage-dark flex items-center space-x-1 cursor-pointer transition-all hover:shadow-2xs"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-sage" />
              <span>Check In</span>
            </button>
            <button
              onClick={() => handleQuickPrompt("location")}
              className="px-2.5 py-1.5 rounded-full bg-white hover:bg-sage-light/30 border border-sage-light/40 text-[11px] font-sans font-medium text-sage-dark flex items-center space-x-1 cursor-pointer transition-all hover:shadow-2xs"
            >
              <MapPin className="w-3.5 h-3.5 text-sky" />
              <span>Send Location</span>
            </button>
            <button
              onClick={() => handleQuickPrompt("explain")}
              className="px-2.5 py-1.5 rounded-full bg-white hover:bg-sage-light/30 border border-sage-light/40 text-[11px] font-sans font-medium text-sage-dark flex items-center space-x-1 cursor-pointer transition-all hover:shadow-2xs"
            >
              <span>🤝 Help Me Explain</span>
            </button>
            <button
              onClick={() => handleQuickPrompt("sos")}
              className="px-2.5 py-1.5 rounded-full bg-coral-light hover:bg-coral/10 border border-coral/30 text-[11px] font-sans font-semibold text-coral flex items-center space-x-1 cursor-pointer transition-all hover:shadow-2xs ml-auto"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-coral" />
              <span>Trigger SOS</span>
            </button>
          </>
        ) : (
          <div className="text-3xs text-sage/70 font-sans tracking-wide py-1 font-medium">
            You are viewing the stream from the {activePersona === "parent" ? "Parent's" : "Adult's"} perspective.
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="bg-white px-4 py-3 border-t border-sage-light/30 flex items-center space-x-2">
        <button className="p-2 text-sage/60 hover:text-sage hover:bg-cream-dark/50 rounded-xl cursor-pointer transition-all">
          <ImageIcon className="w-5 h-5" />
        </button>
        <button className="p-2 text-sage/60 hover:text-sage hover:bg-cream-dark/50 rounded-xl cursor-pointer transition-all">
          <Mic className="w-5 h-5" />
        </button>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={
            activePersona === "child"
              ? "Type message to Mom..."
              : activePersona === "parent"
              ? "Type message to Leo..."
              : "Type message to Leo..."
          }
          className="flex-1 px-4 py-2 text-sm bg-cream border border-sage-light/20 rounded-xl outline-hidden focus:border-sage focus:bg-white transition-all text-sage-dark"
        />
        <button
          onClick={() => handleSend()}
          className="p-2.5 bg-sage hover:bg-sage-dark text-white rounded-xl cursor-pointer shadow-md transition-all hover:scale-105 active:scale-95"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
