import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Camera, VideoOff } from "lucide-react";

interface CandidateVideoProps {
  className?: string;
}

export function CandidateVideo({ className }: CandidateVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: 1280, height: 720 },
        });
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasPermission(true);
      } catch {
        setHasPermission(false);
      }
    };

    startCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div className={cn("relative w-full h-full bg-muted rounded-xl overflow-hidden", className)}>
      {hasPermission === null && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <Camera className="w-12 h-12 text-muted-foreground animate-pulse" />
          <p className="text-sm text-muted-foreground">Starting camera...</p>
        </div>
      )}

      {hasPermission === false && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <VideoOff className="w-12 h-12 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Camera unavailable</p>
        </div>
      )}

      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className={cn(
          "w-full h-full object-cover scale-x-[-1]",
          hasPermission !== true && "invisible"
        )}
      />
    </div>
  );
}
