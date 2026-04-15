import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Camera, AlertCircle, Check } from "lucide-react";

interface CameraPreviewProps {
  onFaceDetected?: (detected: boolean) => void;
  className?: string;
}

export function CameraPreview({ onFaceDetected, className }: CameraPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [faceDetected, setFaceDetected] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: 640, height: 480 },
        });
        
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
        setStream(mediaStream);
        setHasPermission(true);

        // Simulate face detection after a delay
        setTimeout(() => {
          setFaceDetected(true);
          onFaceDetected?.(true);
        }, 2500);
      } catch {
        setHasPermission(false);
        onFaceDetected?.(false);
      }
    };

    startCamera();

    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  useEffect(() => {
    onFaceDetected?.(faceDetected);
  }, [faceDetected, onFaceDetected]);

  return (
    <div className={cn("relative overflow-hidden rounded-xl bg-muted", className)}>
      {hasPermission === null && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <Camera className="w-8 h-8 text-muted-foreground animate-pulse" />
          <p className="text-sm text-muted-foreground">Starting camera...</p>
        </div>
      )}

      {hasPermission === false && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
          <AlertCircle className="w-8 h-8 text-destructive" />
          <p className="text-sm text-destructive text-center">Camera access denied. Please allow camera access to continue.</p>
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

      {/* Face Detection Circle Overlay */}
      {hasPermission === true && (
        <>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className={cn(
                "w-48 h-56 rounded-full border-4 border-dashed transition-all duration-500",
                faceDetected
                  ? "border-success shadow-[0_0_20px_hsl(var(--success)/0.4)]"
                  : "border-primary/60 animate-pulse"
              )}
            />
          </div>

          {/* Status indicator */}
          <div
            className={cn(
              "absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
              faceDetected
                ? "bg-success text-success-foreground"
                : "bg-background/80 backdrop-blur-sm text-foreground"
            )}
          >
            {faceDetected ? (
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                Face detected
              </span>
            ) : (
              "Position your face in the circle"
            )}
          </div>
        </>
      )}
    </div>
  );
}
