import { MedicalBoard } from "@/components/dashboard/medical-board";
import { medicalBoards } from "@/lib/medical-dashboard";

export function SettingsPage() {
  return <MedicalBoard view={medicalBoards.settings} />;
}
