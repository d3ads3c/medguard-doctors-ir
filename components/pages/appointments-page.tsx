import { MedicalBoard } from "@/components/dashboard/medical-board";
import { medicalBoards } from "@/lib/medical-dashboard";

export function AppointmentsPage() {
  return <MedicalBoard view={medicalBoards.appointments} />;
}
