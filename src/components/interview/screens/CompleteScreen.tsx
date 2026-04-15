import { Check } from "lucide-react";
import talentouLogo from "@/assets/talentou-logo.png";

export function CompleteScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-background">
      <div className="w-full max-w-md text-center space-y-8 animate-fade-in-up">
        <img
          src={talentouLogo}
          alt="Talentou"
          className="h-8 mx-auto"
        />

        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center">
            <svg
              className="w-10 h-10 text-success"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" className="animate-checkmark" />
            </svg>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-semibold text-foreground">
            Interview Complete!
          </h1>
          <p className="text-muted-foreground">
            Your responses have been saved successfully.
          </p>
        </div>

        <div className="space-y-4 text-sm text-muted-foreground bg-secondary/30 rounded-lg p-6 border border-border">
          <h3 className="font-medium text-foreground">What happens next?</h3>
          <ul className="space-y-2 text-left">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
              <span>Our team will review your responses</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
              <span>You'll receive feedback within 2-3 business days</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
              <span>Check your email for updates on your application</span>
            </li>
          </ul>
        </div>

        <p className="text-lg text-foreground font-medium">
          Thank you for your time!
        </p>

        <p className="text-sm text-muted-foreground">
          You can safely close this window.
        </p>
      </div>
    </div>
  );
}
