import { useState, useEffect, useCallback } from "react";
import { CandidateVideo } from "../CandidateVideo";
import { InterviewerPIP } from "../InterviewerPIP";
import { ConversationPanel, ConversationMessage } from "../ConversationPanel";

interface MainInterviewScreenProps {
  onComplete: () => void;
}

// Simulated interview conversation flow
const interviewFlow = [
  {
    id: "1",
    type: "video" as const,
    message: "Hello! Thank you for joining us today. I'm excited to learn more about you. Could you start by telling me a bit about yourself and your background?",
    simulatedResponse: "Hi! Thanks for having me. I'm a frontend developer with about 4 years of experience. I've been working mainly with React and TypeScript, building web applications for fintech and e-commerce companies. I studied Computer Science and have always been passionate about creating intuitive user experiences.",
  },
  {
    id: "2",
    type: "video" as const,
    message: "That's a great background! Can you tell me about a challenging project you worked on recently and how you handled it?",
    simulatedResponse: "Sure! Recently I led the migration of a legacy jQuery application to React. The biggest challenge was maintaining feature parity while introducing a component-based architecture. I broke it down into phases, set up a micro-frontend approach so both could coexist, and we completed it over 3 months with zero downtime.",
  },
  {
    id: "3",
    type: "code" as const,
    message: "Impressive! Now let's test your coding skills. Could you write a function that takes an array of numbers and returns the sum of all even numbers?",
  },
  {
    id: "4",
    type: "video" as const,
    message: "Nice solution! How do you stay up to date with new technologies and frameworks in the frontend ecosystem?",
    simulatedResponse: "I follow several tech blogs and newsletters, attend local meetups, and contribute to open-source projects when I can. Recently I've been exploring server components and edge computing patterns. I also like building small side projects to experiment with new tools before recommending them at work.",
  },
  {
    id: "5",
    type: "text" as const,
    message: "That's great to hear. Describe your ideal team environment and how you collaborate with others to deliver results.",
  },
  {
    id: "6",
    type: "video" as const,
    message: "Wonderful! Before we wrap up — do you have any questions for me about this role or the team?",
    simulatedResponse: "Yes, actually! I'd love to know more about the team structure. How large is the frontend team, and what does the typical collaboration process look like between design and engineering?",
    followUp: "Great question! The frontend team currently has 8 engineers split across two squads. We work closely with a dedicated design team using a shared design system. Engineers are involved early in the design process through weekly design reviews, and we use a collaborative approach with PR reviews and pair programming sessions. It's a very supportive environment where everyone's input is valued.",
  },
];

export function MainInterviewScreen({ onComplete }: MainInterviewScreenProps) {
  const [currentFlowIndex, setCurrentFlowIndex] = useState(0);
  const [response, setResponse] = useState("");
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = interviewFlow[currentFlowIndex];
  const isLastQuestion = currentFlowIndex === interviewFlow.length - 1;

  // Simulate interviewer speaking when question changes
  const speakMessage = useCallback((message: string, onDone?: () => void) => {
    setIsSpeaking(true);
    
    const interviewerMessage: ConversationMessage = {
      id: `interviewer-${Date.now()}`,
      role: "interviewer",
      content: message,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, interviewerMessage]);

    const speakDuration = Math.min(message.length * 40, 4000);
    setTimeout(() => {
      setIsSpeaking(false);
      onDone?.();
    }, speakDuration);
  }, []);

  const simulateVideoResponse = useCallback((question: typeof interviewFlow[0]) => {
    if (question.type !== "video" || !question.simulatedResponse) return;

    setTimeout(() => {
      const candidateMessage: ConversationMessage = {
        id: `candidate-${Date.now()}`,
        role: "candidate",
        content: question.simulatedResponse!,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, candidateMessage]);

      // If this question has a follow-up (e.g. answering candidate's question), show it before moving on
      if (question.followUp) {
        setTimeout(() => {
          speakMessage(question.followUp!, () => {
            setTimeout(() => {
              handleInterviewComplete();
            }, 1500);
          });
        }, 1500);
      } else {
        setTimeout(() => {
          const nextIndex = interviewFlow.indexOf(question) + 1;
          if (nextIndex >= interviewFlow.length) {
            handleInterviewComplete();
          } else {
            setCurrentFlowIndex(nextIndex);
          }
        }, 1500);
      }
    }, 2000);
  }, [speakMessage]);

  useEffect(() => {
    const timer = setTimeout(() => {
      speakMessage(currentQuestion.message, () => {
        if (currentQuestion.type === "video") {
          simulateVideoResponse(currentQuestion);
        }
      });
    }, 800);

    return () => clearTimeout(timer);
  }, [currentFlowIndex, currentQuestion, speakMessage, simulateVideoResponse]);

  const handleSubmit = async () => {
    if (!response.trim()) return;

    setIsSubmitting(true);

    // Add candidate response to conversation
    const candidateMessage: ConversationMessage = {
      id: `candidate-${Date.now()}`,
      role: "candidate",
      content: response,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, candidateMessage]);

    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 800));

    if (isLastQuestion) {
      handleInterviewComplete();
    } else {
      setCurrentFlowIndex((prev) => prev + 1);
      setResponse("");
    }

    setIsSubmitting(false);
  };


  const handleInterviewComplete = () => {
    const closingMessage: ConversationMessage = {
      id: `interviewer-closing`,
      role: "interviewer",
      content: "That wraps up our interview! Thank you so much for your time today — it's been a pleasure speaking with you. We'll review everything and get back to you shortly. Have a wonderful day!",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, closingMessage]);
    
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  return (
    <div className="h-screen flex bg-background overflow-hidden">
      {/* Left Panel — Two equal tiles: candidate on top, Talentou AI on bottom */}
      <div className="w-[55%] flex flex-col gap-3 p-4 min-h-0">
        {/* Top tile — Candidate's video */}
        <div className="flex-1 min-h-0">
          <CandidateVideo className="h-full" />
        </div>

        {/* Bottom tile — Talentou AI interviewer (same size) */}
        <div className="flex-1 min-h-0">
          <InterviewerPIP
            isSpeaking={isSpeaking}
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Right Panel - Conversation */}
      <div className="w-[45%] p-4 min-h-0">
        <ConversationPanel
          messages={messages}
          inputType={currentQuestion?.type || "text"}
          value={response}
          onChange={setResponse}
          onSubmit={handleSubmit}
          
          isSubmitting={isSubmitting}
          isSpeaking={isSpeaking}
          className="h-full"
        />
      </div>
    </div>
  );
}
