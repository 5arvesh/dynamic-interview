import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CameraPreview } from "../CameraPreview";
import { MicrophoneTest } from "../MicrophoneTest";
import {
  Wifi, Check, Loader2, Sun, Volume2, Clock,
  MessageSquare, Smile, Eye, Lightbulb, ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import talentouLogo from "@/assets/talentou-logo.png";

const tips = [
  { icon: Sun, label: "Good Lighting", desc: "Face a window or light source for clear video" },
  { icon: Wifi, label: "Stable Connection", desc: "Use a reliable internet connection" },
  { icon: Volume2, label: "Quiet Space", desc: "Find a quiet, distraction-free environment" },
  { icon: Clock, label: "Time Management", desc: "Answer within the time limit shown" },
  { icon: MessageSquare, label: "Speak Clearly", desc: "Take your time and articulate well" },
  { icon: Smile, label: "Be Natural", desc: "Relax and be yourself throughout" },
  { icon: Eye, label: "Eye Contact", desc: "Look at the camera while speaking" },
  { icon: Lightbulb, label: "Prepare Examples", desc: "Have relevant experiences ready" },
];

interface SetupScreenProps {
  roleName: string;
  companyName: string;
  estimatedDuration: string;
  onStart: () => void;
}

export function SetupScreen({ roleName, companyName, estimatedDuration, onStart }: SetupScreenProps) {
  const [cameraReady, setCameraReady] = useState(false);
  const [micReady, setMicReady] = useState(false);
  const [networkReady, setNetworkReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setNetworkReady(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const allReady = cameraReady && micReady && networkReady;

  return (
    <div className="h-screen overflow-hidden bg-background flex">
      {/* Left Panel — Camera & Mic */}
      <div className="w-[55%] flex flex-col border-r border-border bg-muted/5">
        <div className="flex-1 flex flex-col gap-3 p-4 min-h-0">
          <CameraPreview
            onFaceDetected={setCameraReady}
            className="flex-1 min-h-0"
          />
          <MicrophoneTest
            onAudioDetected={setMicReady}
            className="shrink-0 p-3"
          />
        </div>
      </div>

      {/* Right Panel — Content */}
      <div className="w-[45%] flex flex-col overflow-y-auto">
        <div className="flex-1 flex flex-col justify-center gap-6 p-8">

          {/* Logo + Welcome */}
          <div>
            <img src={talentouLogo} alt="Talentou" className="h-8 mb-5" />
            <h1 className="text-2xl font-bold text-foreground mb-1.5">
              Welcome to your interview
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You're interviewing for{" "}
              <span className="text-foreground font-semibold">{roleName}</span>{" "}
              at{" "}
              <span className="text-foreground font-semibold">{companyName}</span>
            </p>
          </div>

          {/* Proctoring notice */}
          <div className="flex items-start gap-3 rounded-xl bg-primary/5 border border-primary/20 px-4 py-3.5">
            <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                This interview is proctored
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                Your video, audio, and screen activity are recorded throughout the
                session to ensure a fair and consistent evaluation.
              </p>
            </div>
          </div>

          {/* Tips grid */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              Quick Tips for Success
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {tips.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="rounded-xl border border-border bg-card p-3 flex flex-col items-center text-center gap-2 hover:border-primary/30 hover:bg-primary/[0.02] transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground leading-tight">
                      {label}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Network check + CTA */}
          <div className="space-y-3">
            <div
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300",
                networkReady
                  ? "border-success/30 bg-success/5"
                  : "border-border bg-muted/20"
              )}
            >
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors",
                  networkReady
                    ? "bg-success/10 text-success"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {networkReady ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Loader2 className="w-4 h-4 animate-spin" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {networkReady ? "Connected" : "Checking connection..."}
                </p>
                <p className="text-xs text-muted-foreground">Internet connection</p>
              </div>
              <Wifi
                className={cn(
                  "w-4 h-4 shrink-0 transition-colors",
                  networkReady ? "text-success" : "text-muted-foreground"
                )}
              />
            </div>

            <Button
              size="lg"
              onClick={onStart}
              disabled={!allReady}
              className="w-full"
            >
              {allReady ? "Continue to Terms →" : "Complete the checks to continue"}
            </Button>

            <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-success inline-block shrink-0" />
              Estimated duration: {estimatedDuration}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
