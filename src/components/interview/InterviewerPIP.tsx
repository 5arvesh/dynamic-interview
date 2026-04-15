import { cn } from "@/lib/utils";

interface InterviewerPIPProps {
  name?: string;
  isSpeaking?: boolean;
  className?: string;
}

export function InterviewerPIP({ name = "Talentou", isSpeaking = false, className }: InterviewerPIPProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center rounded-xl overflow-hidden border border-violet-900/40",
        className
      )}
      style={{
        background: "linear-gradient(145deg, #0c0520 0%, #1a0840 45%, #0f0628 100%)",
      }}
    >
      {/* Dot-grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #a78bfa 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Ambient glow blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className={cn(
            "absolute -top-8 -left-8 w-48 h-48 rounded-full blur-3xl transition-all duration-1000",
            isSpeaking ? "bg-violet-600/35" : "bg-violet-700/20"
          )}
        />
        <div
          className={cn(
            "absolute -bottom-8 -right-8 w-40 h-40 rounded-full blur-3xl transition-all duration-1000",
            isSpeaking ? "bg-indigo-600/30" : "bg-indigo-800/15"
          )}
        />
      </div>

      {/* Radiating rings when speaking */}
      {isSpeaking && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="absolute w-36 h-36 rounded-full border border-violet-400/25 animate-ping"
            style={{ animationDuration: "1.6s" }}
          />
          <div
            className="absolute w-52 h-52 rounded-full border border-violet-500/15 animate-ping"
            style={{ animationDuration: "2.1s", animationDelay: "0.35s" }}
          />
          <div
            className="absolute w-64 h-64 rounded-full border border-violet-600/10 animate-ping"
            style={{ animationDuration: "2.6s", animationDelay: "0.7s" }}
          />
        </div>
      )}

      {/* Avatar */}
      <div
        className={cn(
          "relative z-10 w-24 h-24 rounded-full flex items-center justify-center select-none",
          "bg-white text-primary font-bold text-3xl",
          isSpeaking && "animate-speaking-pulse"
        )}
        style={{
          boxShadow: isSpeaking
            ? "0 0 0 4px rgba(255,255,255,0.15), 0 0 32px rgba(255,255,255,0.25), 0 0 60px rgba(139,92,246,0.3)"
            : "0 0 0 3px rgba(255,255,255,0.1), 0 0 20px rgba(255,255,255,0.12)",
        }}
      >
        T
      </div>

      {/* Speaking waveform / listening indicator */}
      <div className="relative z-10 flex items-center justify-center gap-1.5 mt-5 h-5">
        {isSpeaking ? (
          <>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.32s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.16s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" />
          </>
        ) : (
          <span className="text-sm text-violet-300/60 tracking-wide">Listening...</span>
        )}
      </div>

      {/* Bottom label bar */}
      <div className="absolute bottom-3 left-3 right-3 z-10">
        <div
          className="flex items-center gap-2 rounded-lg px-3 py-2 border border-white/10"
          style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(10px)" }}
        >
          <span
            className={cn(
              "w-2 h-2 rounded-full shrink-0 transition-colors duration-300",
              isSpeaking ? "bg-emerald-400 animate-pulse" : "bg-white/25"
            )}
          />
          <span className="text-sm font-semibold text-white tracking-wide">{name}</span>
          <span className="text-xs text-white/40 ml-auto">
            {isSpeaking ? "Speaking" : "Listening"}
          </span>
        </div>
      </div>
    </div>
  );
}
