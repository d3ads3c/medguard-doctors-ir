import { MedicalBoard } from "@/components/dashboard/medical-board";
import { medicalBoards } from "@/lib/medical-dashboard";

export function DashboardPage() {
  return <MedicalBoard view={medicalBoards.dashboard} />;
}
