import { Check, X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type CheckStatus = "pending" | "checking" | "success" | "error";

interface SystemCheckItemProps {
  icon: React.ReactNode;
  label: string;
  status: CheckStatus;
  errorMessage?: string;
}

export function SystemCheckItem({ icon, label, status, errorMessage }: SystemCheckItemProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 p-4 rounded-lg border transition-colors",
        status === "success" && "border-success bg-success/5",
        status === "error" && "border-destructive bg-destructive/5",
        status === "pending" && "border-border bg-secondary/30",
        status === "checking" && "border-primary bg-primary/5"
      )}
    >
      <div className="text-muted-foreground">{icon}</div>
      <div className="flex-1">
        <p className="font-medium text-foreground">{label}</p>
        {status === "error" && errorMessage && (
          <p className="text-sm text-destructive mt-1">{errorMessage}</p>
        )}
      </div>
      <div>
        {status === "pending" && (
          <div className="w-5 h-5 rounded-full border-2 border-muted" />
        )}
        {status === "checking" && (
          <Loader2 className="w-5 h-5 text-primary animate-spin" />
        )}
        {status === "success" && (
          <div className="w-5 h-5 rounded-full bg-success flex items-center justify-center">
            <Check className="w-3 h-3 text-success-foreground" />
          </div>
        )}
        {status === "error" && (
          <div className="w-5 h-5 rounded-full bg-destructive flex items-center justify-center">
            <X className="w-3 h-3 text-destructive-foreground" />
          </div>
        )}
      </div>
    </div>
  );
}
