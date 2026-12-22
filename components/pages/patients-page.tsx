import { MedicalBoard } from "@/components/dashboard/medical-board";
import { medicalBoards } from "@/lib/medical-dashboard";

export function PatientsPage() {
  return <MedicalBoard view={medicalBoards.patients} />;
}
