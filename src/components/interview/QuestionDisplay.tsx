import { cn } from "@/lib/utils";

interface QuestionDisplayProps {
  questionNumber: number;
  totalQuestions: number;
  question: string;
  type: "text" | "code";
  className?: string;
}

export function QuestionDisplay({
  questionNumber,
  totalQuestions,
  question,
  type,
  className,
}: QuestionDisplayProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center gap-3">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Question {questionNumber} of ~{totalQuestions}
        </span>
        <span
          className={cn(
            "text-xs px-2 py-0.5 rounded-full",
            type === "code"
              ? "bg-accent/10 text-accent"
              : "bg-primary/10 text-primary"
          )}
        >
          {type === "code" ? "Code" : "Text"}
        </span>
      </div>
      <p className="text-lg font-medium text-foreground leading-relaxed">{question}</p>
    </div>
  );
}
