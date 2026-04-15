import { useNavigate } from "react-router-dom";
import { MainInterviewScreen } from "@/components/interview/screens/MainInterviewScreen";

export default function Interview() {
  const navigate = useNavigate();

  return <MainInterviewScreen onComplete={() => navigate("/complete")} />;
}
