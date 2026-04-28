import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, FileText, ShieldCheck } from "lucide-react";
import { CandidateVideo } from "@/components/interview/CandidateVideo";
import talentouLogo from "@/assets/talentou-logo.png";

const eulaSections = [
  {
    title: "Recording Consent",
    body: "By proceeding with this interview, you consent to the recording of your video and audio responses. These recordings will be used solely for the purpose of evaluating your candidacy for the position you have applied for at TechCorp Inc..",
  },
  {
    title: "AI-Assisted Analysis",
    body: "Your responses may be analyzed using artificial intelligence technology to assist in the evaluation process. This includes speech-to-text transcription and sentiment analysis. The AI analysis is used to supplement, not replace, human review of your interview.",
  },
  {
    title: "Data Privacy & Security",
    body: "All interview data is encrypted using industry-standard protocols. Your data is stored securely and access is restricted to authorized personnel only. We comply with GDPR, CCPA, and other applicable data protection regulations.",
  },
  {
    title: "Data Retention",
    body: "Your interview recordings and associated data will be retained for a period of 90 days from the date of the hiring decision, after which they will be automatically deleted unless you are hired, in which case they become part of your employee record.",
  },
  {
    title: "Your Rights",
    body: "You have the right to request access to, correction of, or deletion of your personal data at any time. You may withdraw your consent and discontinue the interview process at any point. To exercise these rights, please contact our HR department.",
  },
  {
    title: "Technical Requirements",
    body: "To complete this interview, you need a stable internet connection, a working webcam, and a microphone. Please ensure you are in a quiet, well-lit environment for the best experience.",
  },
  {
    title: "Fair Evaluation",
    body: "We are committed to a fair and unbiased evaluation process. All candidates are assessed using the same criteria, and we do not discriminate based on race, gender, age, disability, or any other protected characteristic.",
  },
];

export default function EULA() {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="h-screen overflow-hidden bg-background flex">
      {/* Left Panel — Camera Feed */}
      <div className="w-[40%] flex flex-col border-r border-border bg-muted/5">
        <div className="flex-1 min-h-0 flex items-center justify-center p-6">
          <CandidateVideo className="w-full max-h-[280px] rounded-xl" />
        </div>
      </div>

      {/* Right Panel — EULA */}
      <div className="w-[60%] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="px-8 pt-7 pb-4 shrink-0">
          <img src={talentouLogo} alt="Talentou" className="h-7 mb-5" />
          <div className="flex items-center gap-2.5 mb-1">
            <FileText className="w-5 h-5 text-primary shrink-0" />
            <h1 className="text-xl font-bold text-foreground">Terms &amp; Conditions</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Please read the following carefully before proceeding to your interview.
          </p>
        </div>

        {/* EULA Scrollable Box */}
        <div className="flex-1 min-h-0 mx-8 border border-border rounded-xl overflow-y-auto bg-card/50">
          <div className="p-5">
            {eulaSections.map((section, index) => (
              <div key={index}>
                {index > 0 && (
                  <div className="border-t border-border/60 my-4" />
                )}
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-primary/10 text-primary text-[11px] font-bold flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-foreground mb-1">
                      {section.title}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {section.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer — outside the box */}
        <div className="px-8 py-5 shrink-0 border-t border-border bg-background">
          <label
            htmlFor="agree"
            className="flex items-start gap-3 cursor-pointer select-none mb-4 group"
          >
            <Checkbox
              id="agree"
              checked={agreed}
              onCheckedChange={(checked) => setAgreed(checked === true)}
              className="mt-0.5 shrink-0"
            />
            <span className="text-sm text-foreground leading-snug group-hover:text-foreground/80 transition-colors">
              I have read and agree to the terms and conditions
            </span>
          </label>

          <div className="flex gap-3">
            <Button
              variant="outline"
              size="default"
              onClick={() => navigate("/setup")}
              className="flex items-center gap-1.5 shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Button
              size="default"
              disabled={!agreed}
              onClick={() => navigate("/interview")}
              className="flex-1 gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              I Agree &amp; Proceed to Interview
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
