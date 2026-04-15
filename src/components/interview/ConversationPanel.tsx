import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Video, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ConversationMessage {
  id: string;
  role: "interviewer" | "candidate";
  content: string;
  timestamp: Date;
}

interface ConversationPanelProps {
  messages: ConversationMessage[];
  inputType: "text" | "code" | "video";
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onVideoContinue?: () => void;
  isSubmitting?: boolean;
  isSpeaking?: boolean;
  className?: string;
}

export function ConversationPanel({
  messages,
  inputType,
  value,
  onChange,
  onSubmit,
  onVideoContinue,
  isSubmitting = false,
  isSpeaking = false,
  className,
}: ConversationPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [lineNumbers, setLineNumbers] = useState<number[]>([1]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    const lines = value.split("\n").length;
    setLineNumbers(Array.from({ length: Math.max(lines, 10) }, (_, i) => i + 1));
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && inputType === "text") {
      e.preventDefault();
      if (value.trim() && !isSubmitting) {
        onSubmit();
      }
    }
  };

  return (
    <div className={cn("flex flex-col h-full bg-background rounded-xl border border-border", className)}>
      {/* Header */}
      <div className="px-4 py-3 border-b border-border">
        <h3 className="font-medium text-foreground">Conversation</h3>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "animate-fade-in-up",
              message.role === "candidate" && "pl-4"
            )}
          >
            <div className="flex items-center gap-2 mb-1">
              <span
                className={cn(
                  "text-xs font-medium",
                  message.role === "interviewer" ? "text-primary" : "text-muted-foreground"
                )}
              >
                {message.role === "interviewer" ? "Interviewer" : "You"}
              </span>
              <span className="text-xs text-muted-foreground">
                {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
            <p
              className={cn(
                "text-sm leading-relaxed whitespace-pre-wrap",
                message.role === "interviewer" ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {message.content}
            </p>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-border">
        {inputType === "video" ? (
          <div className="flex items-center justify-center gap-2 text-muted-foreground py-2">
            <Video className="w-4 h-4" />
            <span className="text-sm">Respond verbally on camera</span>
          </div>
        ) : inputType === "code" ? (
          <div className="rounded-lg border border-border bg-muted/30 overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-muted/50">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-success/50" />
              </div>
              <span className="text-xs text-muted-foreground ml-2">JavaScript</span>
            </div>
            <div className="flex max-h-[200px] overflow-auto">
              <div className="p-3 text-xs font-mono text-muted-foreground select-none border-r border-border bg-muted/30">
                {lineNumbers.map((num) => (
                  <div key={num} className="leading-5 text-right pr-2">
                    {num}
                  </div>
                ))}
              </div>
              <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="flex-1 p-3 bg-transparent text-foreground font-mono text-sm resize-none focus:outline-none leading-5"
                placeholder="// Write your code here..."
                rows={8}
              />
            </div>
          </div>
        ) : (
          <Textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your response..."
            className="min-h-[80px] resize-none"
          />
        )}

        {inputType !== "video" && (
          <div className="flex justify-end mt-3">
            <Button
              onClick={onSubmit}
              disabled={!value.trim() || isSubmitting}
              size="sm"
              className="gap-2"
            >
              <Send className="w-4 h-4" />
              Send
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
