"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ArrowLeft, RefreshCw, Send } from "lucide-react";

interface ExplainToolProps {
  onComplete: (composedText: string) => void;
  onClose: () => void;
}

interface QuestionStep {
  id: number;
  title: string;
  field: "feeling" | "location" | "trigger" | "recipient";
  options: { label: string; emoji: string; value: string }[];
}

const steps: QuestionStep[] = [
  {
    id: 1,
    title: "How are you feeling right now?",
    field: "feeling",
    options: [
      { label: "Scared or worried", emoji: "😟", value: "scared" },
      { label: "Lost or confused", emoji: "🧭", value: "lost" },
      { label: "Uncomfortable", emoji: "🤫", value: "uncomfortable" },
      { label: "Not feeling well", emoji: "🤒", value: "sick" },
    ],
  },
  {
    id: 2,
    title: "Where are you located?",
    field: "location",
    options: [
      { label: "Walking/Heading home", emoji: "🚶‍♂️", value: "on my way home" },
      { label: "At school grounds", emoji: "🏫", value: "at school" },
      { label: "At the park crossing", emoji: "🌳", value: "at the park" },
      { label: "A friend's house", emoji: "🏠", value: "at a friend's house" },
    ],
  },
  {
    id: 3,
    title: "What is going on?",
    field: "trigger",
    options: [
      { label: "A stranger is talking to me", emoji: "👥", value: "a stranger is trying to talk to me" },
      { label: "Someone is following me", emoji: "👣", value: "I feel like someone is following me" },
      { label: "My ride didn't show up", emoji: "🚘", value: "my ride hasn't arrived yet" },
      { label: "I took a wrong turn", emoji: "🔀", value: "I lost my way" },
    ],
  },
  {
    id: 4,
    title: "Who should we send this to?",
    field: "recipient",
    options: [
      { label: "Sarah (Mom)", emoji: "👩", value: "Mom" },
      { label: "Uncle Dave (Adult)", emoji: "👨", value: "Uncle Dave" },
      { label: "Both Guardians", emoji: "🛡️", value: "my Safety Circle" },
    ],
  },
];

export default function ExplainTool({ onComplete, onClose }: ExplainToolProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState({
    feeling: "",
    location: "",
    trigger: "",
    recipient: "",
  });
  const [isSent, setIsSent] = useState(false);

  const handleSelect = (field: string, value: string) => {
    setSelections((prev) => ({ ...prev, [field]: value }));
    // Wait a brief moment for visual select effect, then advance step
    setTimeout(() => {
      if (currentStep < steps.length) {
        setCurrentStep((prev) => prev + 1);
      }
    }, 300);
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setSelections({ feeling: "", location: "", trigger: "", recipient: "" });
    setCurrentStep(0);
    setIsSent(false);
  };

  // Compile final readable message from selections
  const compileMessage = () => {
    const f = selections.feeling;
    const l = selections.location;
    const t = selections.trigger;
    const r = selections.recipient;

    if (!f || !l || !t || !r) return "Please complete all steps to build your message.";

    return `Hi ${r}, I am writing to let you know that I'm feeling a bit ${f} right now while I am ${l}. The reason is that ${t}. Can you call me or come check on me?`;
  };

  const handleSend = () => {
    setIsSent(true);
    setTimeout(() => {
      onComplete(compileMessage());
    }, 1200);
  };

  const progressPercentage = (currentStep / steps.length) * 100;

  return (
    <div className="flex flex-col h-full min-h-[420px] bg-cream p-5 border border-sage-light/30 rounded-2xl shadow-xl overflow-hidden justify-between">
      
      {/* Top Navigation */}
      <div className="flex items-center justify-between border-b border-sage-light/30 pb-3">
        <div className="flex items-center space-x-2">
          {currentStep > 0 && !isSent && (
            <button
              onClick={handleBack}
              className="p-1 text-sage hover:bg-sage-light/40 rounded-lg cursor-pointer transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <span className="font-display font-bold text-sm text-sage-dark">
            🤝 Explain Tool Wizard
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-xs font-semibold text-sage hover:underline cursor-pointer"
        >
          Cancel
        </button>
      </div>

      {/* Progress Indicator */}
      {!isSent && (
        <div className="mt-3">
          <div className="h-1.5 w-full bg-sage-light/40 rounded-full overflow-hidden">
            <div
              className="h-full bg-sage transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="flex justify-between mt-1 text-[10px] font-semibold text-sage-dark/60 uppercase">
            <span>Step {Math.min(currentStep + 1, steps.length)} of {steps.length}</span>
            <span>{Math.round(progressPercentage)}% Completed</span>
          </div>
        </div>
      )}

      {/* Center Questionnaire */}
      <div className="flex-1 my-6 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {isSent ? (
            <motion.div
              key="sent-success"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-6 flex flex-col items-center justify-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-sage-light flex items-center justify-center text-sage">
                <Check className="w-8 h-8 animate-bounce" strokeWidth={3} />
              </div>
              <h3 className="text-lg font-display font-semibold text-sage-dark">
                Message Compiling...
              </h3>
              <p className="text-xs text-sage/80 max-w-sm">
                Generating high-priority check-in message and sending to your Safety Circle.
              </p>
            </motion.div>
          ) : currentStep < steps.length ? (
            <motion.div
              key={`step-${currentStep}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <h4 className="text-base md:text-lg font-display font-medium text-sage-dark leading-snug">
                {steps[currentStep].title}
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {steps[currentStep].options.map((opt) => {
                  const field = steps[currentStep].field;
                  const isSelected = selections[field] === opt.value;

                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleSelect(field, opt.value)}
                      className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
                        isSelected
                          ? "bg-sage border-sage text-white shadow-md scale-102"
                          : "bg-white border-sage-light/20 text-sage-dark hover:border-sage/40 hover:bg-sage-light/10"
                      }`}
                    >
                      <span className="text-2xl">{opt.emoji}</span>
                      <span className="text-xs font-medium font-sans text-center leading-tight">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            // Final Summary Screen
            <motion.div
              key="explain-summary"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <h4 className="text-sm uppercase tracking-wider font-semibold text-sage/80">
                Preview Composed Message
              </h4>
              <div className="bg-white border border-sage-light/30 p-4 rounded-xl shadow-inner">
                <p className="text-sm font-sans text-sage-dark leading-relaxed italic">
                  "{compileMessage()}"
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleReset}
                  className="flex-1 py-2.5 rounded-xl border border-sage/20 text-xs font-semibold text-sage hover:bg-sage-light/10 cursor-pointer flex items-center justify-center space-x-1 transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Restart Wizard</span>
                </button>
                <button
                  onClick={handleSend}
                  className="flex-1 py-2.5 rounded-xl bg-sage hover:bg-sage-dark text-xs font-semibold text-white shadow-md cursor-pointer flex items-center justify-center space-x-1.5 transition-all hover:scale-102"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send to Circle</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Simple tip */}
      {!isSent && (
        <div className="text-center text-[10px] text-sage/60 font-sans mt-3">
          This wizard translates thoughts into structured messages for parents.
        </div>
      )}
      
    </div>
  );
}
