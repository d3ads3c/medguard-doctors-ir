"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ProfileCompletionAlert } from "@/components/auth/profile-completion-alert";

export function DashboardProfileAlert() {
  const router = useRouter();
  const searchParams = useSearchParams();

  if (searchParams.get("completeProfile") !== "1") return null;

  return <ProfileCompletionAlert onStart={() => router.push("/onboarding")} />;
}
