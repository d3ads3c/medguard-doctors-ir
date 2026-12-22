import { Suspense } from "react";
import { DashboardProfileAlert } from "@/components/dashboard/dashboard-profile-alert";
import { DashboardPage } from "@/components/pages/dashboard-page";

export default function DashboardRoute() {
  return (
    <>
      <DashboardPage />
      <Suspense fallback={null}>
        <DashboardProfileAlert />
      </Suspense>
    </>
  );
}
