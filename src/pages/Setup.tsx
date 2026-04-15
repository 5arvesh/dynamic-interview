import { useNavigate } from "react-router-dom";
import { SetupScreen } from "@/components/interview/screens/SetupScreen";

const mockInterviewData = {
  roleName: "Senior Frontend Developer",
  companyName: "TechCorp Inc.",
  estimatedDuration: "~15 minutes",
};

export default function Setup() {
  const navigate = useNavigate();

  return (
    <SetupScreen
      roleName={mockInterviewData.roleName}
      companyName={mockInterviewData.companyName}
      estimatedDuration={mockInterviewData.estimatedDuration}
      onStart={() => navigate("/eula")}
    />
  );
}
