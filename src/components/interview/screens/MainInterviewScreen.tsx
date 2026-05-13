import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { CandidateVideo } from "../CandidateVideo";
import { Send, SkipForward, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface MainInterviewScreenProps {
  onComplete: () => void;
}

const interviewFlow = [
  {
    id: "1",
    type: "video" as const,
    message: "Hello! Thank you for joining us today. I'm excited to learn more about you. Could you start by telling me a bit about yourself and your background?",
    simulatedResponse: "Hi! Thanks for having me. I'm a frontend developer with about 4 years of experience. I've been working mainly with React and TypeScript, building web applications for fintech and e-commerce companies. I studied Computer Science and have always been passionate about creating intuitive user experiences.",
  },
  {
    id: "2",
    type: "video" as const,
    message: "That's a great background! Can you tell me about a challenging project you worked on recently and how you handled it?",
    simulatedResponse: "Sure! Recently I led the migration of a legacy jQuery application to React. The biggest challenge was maintaining feature parity while introducing a component-based architecture. I broke it down into phases, set up a micro-frontend approach so both could coexist, and we completed it over 3 months with zero downtime.",
  },
  {
    id: "3",
    type: "code" as const,
    message: "Impressive! Now let's test your coding skills. Could you write a function that takes an array of numbers and returns the sum of all even numbers?",
  },
  {
    id: "4",
    type: "video" as const,
    message: "Nice solution! How do you stay up to date with new technologies and frameworks in the frontend ecosystem?",
    simulatedResponse: "I follow several tech blogs and newsletters, attend local meetups, and contribute to open-source projects when I can. Recently I've been exploring server components and edge computing patterns. I also like building small side projects to experiment with new tools before recommending them at work.",
  },
  {
    id: "5",
    type: "text" as const,
    message: "That's great to hear. Describe your ideal team environment and how you collaborate with others to deliver results.",
  },
  {
    id: "6",
    type: "video" as const,
    message: "Wonderful! Before we wrap up — do you have any questions for me about this role or the team?",
    simulatedResponse: "Yes, actually! I'd love to know more about the team structure. How large is the frontend team, and what does the typical collaboration process look like between design and engineering?",
    followUp: "Great question! The frontend team currently has 8 engineers split across two squads. We work closely with a dedicated design team using a shared design system. Engineers are involved early in the design process through weekly design reviews, and we use a collaborative approach with PR reviews and pair programming sessions. It's a very supportive environment where everyone's input is valued.",
  },
];

export function MainInterviewScreen({ onComplete }: MainInterviewScreenProps) {
  const navigate = useNavigate();
  const [currentFlowIndex, setCurrentFlowIndex] = useState(0);
  const [response, setResponse] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentCaption, setCurrentCaption] = useState("");

  const currentQuestion = interviewFlow[currentFlowIndex];
  const isLastQuestion = currentFlowIndex === interviewFlow.length - 1;
  const inputType = currentQuestion?.type || "video";
  const showInput = (inputType === "text" || inputType === "code") && !isSpeaking;

  const speakMessage = useCallback((message: string, onDone?: () => void) => {
    setIsSpeaking(true);
    setCurrentCaption(message);
    const speakDuration = Math.min(message.length * 40, 4000);
    setTimeout(() => {
      setIsSpeaking(false);
      onDone?.();
    }, speakDuration);
  }, []);

  const simulateVideoResponse = useCallback(
    (question: (typeof interviewFlow)[0]) => {
      if (question.type !== "video" || !question.simulatedResponse) return;
      setTimeout(() => {
        if (question.followUp) {
          setTimeout(() => {
            speakMessage(question.followUp!, () => {
              setTimeout(() => handleInterviewComplete(), 1500);
            });
          }, 1500);
        } else {
          setTimeout(() => {
            const nextIndex = interviewFlow.indexOf(question) + 1;
            if (nextIndex >= interviewFlow.length) {
              handleInterviewComplete();
            } else {
              setCurrentFlowIndex(nextIndex);
            }
          }, 1500);
        }
      }, 2000);
    },
    [speakMessage]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      speakMessage(currentQuestion.message, () => {
        if (currentQuestion.type === "video") {
          simulateVideoResponse(currentQuestion);
        }
      });
    }, 800);

    // Toast on last question
    let toastTimer: ReturnType<typeof setTimeout>;
    if (currentFlowIndex === interviewFlow.length - 1) {
      toastTimer = setTimeout(() => {
        toast("Interview ending soon", {
          description: "This is your final question. Thank you for your time — we'll be in touch shortly!",
          duration: 7000,
        });
      }, 1200);
    }

    return () => {
      clearTimeout(timer);
      clearTimeout(toastTimer);
    };
  }, [currentFlowIndex, currentQuestion, speakMessage, simulateVideoResponse]);

  const handleSubmit = async () => {
    if (!response.trim()) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    if (isLastQuestion) {
      handleInterviewComplete();
    } else {
      setCurrentFlowIndex((prev) => prev + 1);
      setResponse("");
    }
    setIsSubmitting(false);
  };

  const handleSkip = () => {
    if (isLastQuestion) {
      handleInterviewComplete();
      return;
    }
    setCurrentFlowIndex((prev) => prev + 1);
    setResponse("");
  };

  const handleInterviewComplete = () => {
    setCurrentCaption(
      "That wraps up our interview! Thank you so much for your time today — it's been a pleasure speaking with you. We'll review everything and get back to you shortly. Have a wonderful day!"
    );
    setTimeout(() => onComplete(), 2500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (response.trim() && !isSubmitting) handleSubmit();
    }
  };

  return (
    <div
      className="h-screen relative overflow-hidden"
      style={{
        background: "linear-gradient(145deg, #1e0b55 0%, #2e136d 55%, #1a0a4a 100%)",
      }}
    >
      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #c4b5fd 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Ambient glow blobs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl bg-violet-600/20 pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[420px] h-[420px] rounded-full blur-3xl bg-indigo-700/20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl bg-purple-800/15 pointer-events-none" />

      {/* ── Top-left: Speaking / Listening badge ── */}
      <div className="absolute top-4 left-4 z-30">
        <div
          className={cn(
            "flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium backdrop-blur-sm border transition-all duration-500",
            isSpeaking
              ? "bg-blue-600/75 text-white border-blue-400/30"
              : "bg-white/8 text-white/50 border-white/10"
          )}
        >
          <span
            className={cn(
              "w-2 h-2 rounded-full transition-colors duration-300",
              isSpeaking ? "bg-blue-300 animate-pulse" : "bg-white/25"
            )}
          />
          {isSpeaking ? "Speaking" : "Listening"}
        </div>
      </div>

      {/* ── Top-right: Question progress ── */}
      <div className="absolute top-4 right-4 z-30">
        <div className="flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm text-white/50 border border-white/10 backdrop-blur-sm bg-white/5">
          Question {currentFlowIndex + 1}
          <span className="text-white/25">/</span>
          {interviewFlow.length}
        </div>
      </div>

      {/* ── Center: AI avatar + waveform + caption ── */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        {/* Radiating rings when speaking */}
        <div className="relative flex items-center justify-center">
          {isSpeaking && (
            <>
              <div
                className="absolute w-44 h-44 rounded-full border border-violet-400/20 animate-ping"
                style={{ animationDuration: "1.6s" }}
              />
              <div
                className="absolute w-64 h-64 rounded-full border border-violet-500/12 animate-ping"
                style={{ animationDuration: "2.1s", animationDelay: "0.35s" }}
              />
              <div
                className="absolute w-80 h-80 rounded-full border border-violet-600/8 animate-ping"
                style={{ animationDuration: "2.6s", animationDelay: "0.7s" }}
              />
            </>
          )}

          {/* Avatar */}
          <div
            className={cn(
              "relative z-10 w-28 h-28 rounded-full flex items-center justify-center bg-white text-primary font-bold text-4xl select-none transition-all duration-700",
              isSpeaking && "animate-speaking-pulse"
            )}
            style={{
              boxShadow: isSpeaking
                ? "0 0 0 5px rgba(255,255,255,0.12), 0 0 50px rgba(255,255,255,0.28), 0 0 100px rgba(139,92,246,0.35)"
                : "0 0 0 3px rgba(255,255,255,0.08), 0 0 30px rgba(255,255,255,0.12)",
            }}
          >
            T
          </div>
        </div>

        {/* Animated waveform bars / Listening text */}
        <div className="flex items-end justify-center gap-[3px] mt-5 h-6">
          {isSpeaking ? (
            <>
              <span className="w-[3px] rounded-full bg-blue-400 animate-bounce h-3 [animation-delay:-0.40s]" />
              <span className="w-[3px] rounded-full bg-blue-400 animate-bounce h-5 [animation-delay:-0.28s]" />
              <span className="w-[3px] rounded-full bg-blue-400 animate-bounce h-4 [animation-delay:-0.16s]" />
              <span className="w-[3px] rounded-full bg-blue-400 animate-bounce h-6" />
              <span className="w-[3px] rounded-full bg-blue-400 animate-bounce h-3 [animation-delay:-0.08s]" />
            </>
          ) : (
            <span className="text-sm text-violet-300/55 tracking-wide">Listening...</span>
          )}
        </div>

        <p className="text-white/35 text-[11px] uppercase tracking-[0.2em] mt-2.5 font-medium">
          Talentou AI
        </p>

        {/* Caption card */}
        {currentCaption && (
          <div className="mt-9 w-full max-w-2xl px-6">
            <div
              className="rounded-2xl border border-white/10 p-5 animate-fade-in-up"
              style={{ background: "rgba(0,0,0,0.40)", backdropFilter: "blur(14px)" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                <span className="text-[11px] font-semibold text-blue-400 uppercase tracking-[0.15em]">
                  Talentou AI
                </span>
              </div>
              <p className="text-white/90 text-center leading-relaxed text-sm">
                {currentCaption}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ── Top-center: Skip & End controls ── */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        <Button
          size="sm"
          onClick={handleSkip}
          className="gap-1.5 text-white/70 border-white/15 hover:text-white hover:border-white/30 hover:bg-white/10 h-8 px-3 text-xs font-medium backdrop-blur-sm"
          style={{ background: "rgba(255,255,255,0.06)" }}
          variant="outline"
        >
          <SkipForward className="w-3.5 h-3.5" />
          Skip Question
        </Button>
        <Button
          size="sm"
          onClick={() => navigate("/")}
          className="gap-1.5 text-red-400/80 border-red-500/20 hover:text-red-300 hover:border-red-400/40 hover:bg-red-500/10 h-8 px-3 text-xs font-medium backdrop-blur-sm"
          style={{ background: "rgba(239,68,68,0.06)" }}
          variant="outline"
        >
          <LogOut className="w-3.5 h-3.5" />
          End Interview
        </Button>
      </div>

      {/* ── Right column: Notes panel (typed questions only) + Camera PIP ── */}
      <div className="absolute right-6 bottom-6 z-30 flex flex-col gap-3">

        {/* Notes / answer panel — appears only for text & code questions after speaking */}
        {showInput && (
          <div
            className="w-[280px] rounded-2xl border border-white/12 overflow-hidden animate-fade-in-up"
            style={{ background: "rgba(8,2,24,0.65)", backdropFilter: "blur(18px)" }}
          >
            {/* Header */}
            <div className="px-4 py-2.5 border-b border-white/8 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
              <span className="text-[11px] font-semibold text-white/45 uppercase tracking-[0.12em]">
                Your Answer
              </span>
            </div>

            {/* Notepad textarea */}
            <Textarea
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                inputType === "code"
                  ? "Write your solution here..."
                  : "Type your response here..."
              }
              className="min-h-[140px] resize-none bg-transparent border-0 text-white/90 placeholder:text-white/20 focus-visible:ring-0 rounded-none text-sm leading-relaxed px-4 py-3"
            />

            {/* Footer */}
            <div className="px-3 py-2.5 border-t border-white/8 flex items-center justify-between">
              <span className="text-[11px] text-white/25">
                Enter to send
              </span>
              <Button
                onClick={handleSubmit}
                disabled={!response.trim() || isSubmitting}
                size="sm"
                className="gap-1.5 bg-violet-600 hover:bg-violet-500 text-white border-0 h-7 px-3 text-xs"
              >
                <Send className="w-3 h-3" />
                Send
              </Button>
            </div>
          </div>
        )}

        {/* Candidate PIP */}
        <div className="relative w-[280px] rounded-xl overflow-hidden shadow-2xl border border-white/15">
          <CandidateVideo className="h-40 rounded-none" />
          <div
            className="absolute bottom-2 left-2 rounded-md px-2 py-0.5 text-white text-xs font-medium"
            style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(6px)" }}
          >
            You
          </div>
        </div>

      </div>
    </div>
  );
}
