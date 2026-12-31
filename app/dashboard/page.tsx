import DashboardClient from "./DashboardClient";
import { dashboardProjectOrUndefined, isDashboardProjectLocked } from "@/lib/serverProjectAccess";

export const metadata = {
  title: "Dashboard - Sistem Dokumentasi Progres",
  description: "Akses fitur sistem: Laporan Progres dan Riwayat Laporan",
};

export default async function DashboardPage({ searchParams }: { searchParams?: { project?: string } }) {
  const projectParam = await dashboardProjectOrUndefined(searchParams?.project);
  return <DashboardClient initialProject={projectParam} lockedToSampoerna={await isDashboardProjectLocked()} />;
}
