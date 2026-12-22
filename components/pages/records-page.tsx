import { MedicalBoard } from "@/components/dashboard/medical-board";
import { medicalBoards } from "@/lib/medical-dashboard";

export function RecordsPage() {
  return <MedicalBoard view={medicalBoards.records} />;
}
