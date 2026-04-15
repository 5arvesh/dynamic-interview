import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Mic, AlertCircle, Check } from "lucide-react";

interface MicrophoneTestProps {
  onAudioDetected?: (detected: boolean) => void;
  className?: string;
}

export function MicrophoneTest({ onAudioDetected, className }: MicrophoneTestProps) {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const [audioDetected, setAudioDetected] = useState(false);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationRef = useRef<number>();
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    const startMicrophone = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        setHasPermission(true);

        const audioContext = new AudioContext();
        const analyser = audioContext.createAnalyser();
        const source = audioContext.createMediaStreamSource(stream);
        
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.8;
        source.connect(analyser);
        analyserRef.current = analyser;

        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        let consecutiveHighLevels = 0;

        const updateLevel = () => {
          analyser.getByteFrequencyData(dataArray);
          const average = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
          const normalizedLevel = Math.min(average / 128, 1);
          setAudioLevel(normalizedLevel);

          // Detect sustained audio
          if (normalizedLevel > 0.15) {
            consecutiveHighLevels++;
            if (consecutiveHighLevels > 10 && !audioDetected) {
              setAudioDetected(true);
              onAudioDetected?.(true);
            }
          } else {
            consecutiveHighLevels = 0;
          }

          animationRef.current = requestAnimationFrame(updateLevel);
        };

        updateLevel();
      } catch {
        setHasPermission(false);
        onAudioDetected?.(false);
      }
    };

    startMicrophone();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  useEffect(() => {
    onAudioDetected?.(audioDetected);
  }, [audioDetected, onAudioDetected]);

  const bars = 8;

  return (
    <div className={cn("p-6 rounded-xl bg-muted/50 border border-border", className)}>
      <div className="flex items-center gap-4">
        <div
          className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
            hasPermission === false
              ? "bg-destructive/10 text-destructive"
              : audioDetected
              ? "bg-success/10 text-success"
              : "bg-primary/10 text-primary"
          )}
        >
          {hasPermission === false ? (
            <AlertCircle className="w-6 h-6" />
          ) : audioDetected ? (
            <Check className="w-6 h-6" />
          ) : (
            <Mic className="w-6 h-6" />
          )}
        </div>

        <div className="flex-1">
          <h4 className="font-medium text-foreground">
            {hasPermission === null
              ? "Requesting microphone access..."
              : hasPermission === false
              ? "Microphone access denied"
              : audioDetected
              ? "Microphone working"
              : "Say something to test"}
          </h4>

          {hasPermission === true && (
            <div className="flex items-end gap-1 h-8 mt-2">
              {Array.from({ length: bars }).map((_, i) => {
                const barHeight = Math.max(
                  8,
                  Math.min(32, audioLevel * 40 + Math.sin(Date.now() / 100 + i) * 4)
                );
                const isActive = audioLevel > i / bars;
                return (
                  <div
                    key={i}
                    className={cn(
                      "w-3 rounded-full transition-all duration-75",
                      isActive
                        ? audioDetected
                          ? "bg-success"
                          : "bg-primary"
                        : "bg-border"
                    )}
                    style={{
                      height: `${barHeight}px`,
                    }}
                  />
                );
              })}
            </div>
          )}

          {hasPermission === false && (
            <p className="text-sm text-destructive mt-1">
              Please allow microphone access in your browser settings.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
