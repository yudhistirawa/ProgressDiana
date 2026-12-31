import { dashboardProject } from "@/lib/serverProjectAccess";
import FormTahapSatuClient from "./FormTahapSatuClient";
import ConfirmNavigationButton from "@/components/ConfirmNavigationButton";
import { formStorageKey, unsavedFlagKey, UNSAVED_PROGRESS_CONFIRM_MESSAGE } from "@/lib/progressDraftKeys";
import ProgressStageTitle from "../ProgressStageTitle";

export const metadata = {
  title: "Laporan Progres - Sistem Dokumentasi Progres",
  description: "Formulir pengisian laporan progres",
};

type Props = { searchParams?: Promise<{ project?: string; stageId?: string }> };

export default async function LaporanTahapSatu({ searchParams }: Props) {
  const params = await searchParams;
  const projectParam = await dashboardProject(params?.project);
  const stageId = params?.stageId;
  const backHref = projectParam === "bungtomo" || projectParam === "sampoerna" ? "/dashboard" : `/dashboard/laporan-progres?project=${projectParam}`;
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white text-neutral-900">
      {/* Decorative background - desktop/tablet */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden sm:block">
        <div aria-hidden className="absolute -left-24 -top-24 w-80 h-80 bg-neutral-900 rounded-3xl rotate-[25deg]" />
        <div aria-hidden className="absolute left-24 -top-14 w-60 h-60 bg-red-600 rounded-3xl rotate-[25deg] opacity-95" />
        <div aria-hidden className="absolute left-56 -top-20 w-80 h-80 bg-neutral-200 rounded-3xl rotate-[25deg]" />
        <div aria-hidden className="absolute -right-20 bottom-24 w-80 h-80 bg-neutral-100 rounded-3xl rotate-[25deg]" />
        <div aria-hidden className="absolute -right-10 -bottom-10 w-60 h-60 bg-red-600 rounded-3xl rotate-[25deg]" />
        <div aria-hidden className="absolute right-40 -bottom-24 w-72 h-72 bg-neutral-300 rounded-3xl rotate-[25deg]" />
      </div>

      {/* Decorative background - mobile */}
      <div className="pointer-events-none absolute inset-0 -z-10 sm:hidden">
        <div aria-hidden className="absolute -left-16 -top-16 w-40 h-40 bg-red-600 rounded-3xl rotate-[25deg]" />
        <div aria-hidden className="absolute -right-16 -bottom-16 w-40 h-40 bg-neutral-300 rounded-3xl rotate-[25deg]" />
      </div>

      {/* Topbar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-neutral-200 shadow-sm">
        <div className="mx-auto max-w-2xl sm:max-w-3xl px-3 sm:px-4 py-3 flex items-center justify-between">
          <ConfirmNavigationButton
            href={backHref}
            draftStorageKey={formStorageKey(1)}
            unsavedSessionKey={unsavedFlagKey(1)}
            confirmMessage={UNSAVED_PROGRESS_CONFIRM_MESSAGE}
            className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-100 shadow-sm"
            title="Kembali"
            aria-label={backHref === "/dashboard" ? "Kembali ke dashboard" : "Kembali ke daftar laporan progres"}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d="M13.7 7.3a1 1 0 0 0-1.4 0l-4 4a1 1 0 0 0 0 1.4l4 4a1 1 0 0 0 1.4-1.4L10.41 12l3.3-3.3a1 1 0 0 0 0-1.4Z" />
            </svg>
          </ConfirmNavigationButton>
          <ProgressStageTitle project={projectParam} stage={1} stageId={stageId} />
          <div className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-neutral-300 bg-white text-red-600 shadow-sm">
            <svg viewBox="0 0 100 100" className="h-4 w-4" fill="currentColor" aria-hidden>
              <g transform="translate(50,50)">
                <rect x="-3.5" y="-28" width="7" height="18" rx="2" />
                <rect x="-3.5" y="10" width="7" height="18" rx="2" transform="rotate(180)" />
                <rect x="-3.5" y="-28" width="7" height="18" rx="2" transform="rotate(45)" />
                <rect x="-3.5" y="-28" width="7" height="18" rx="2" transform="rotate(90)" />
                <rect x="-3.5" y="-28" width="7" height="18" rx="2" transform="rotate(135)" />
                <rect x="-3.5" y="-28" width="7" height="18" rx="2" transform="rotate(225)" />
                <rect x="-3.5" y="-28" width="7" height="18" rx="2" transform="rotate(270)" />
                <rect x="-3.5" y="-28" width="7" height="18" rx="2" transform="rotate(315)" />
              </g>
            </svg>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-2xl sm:max-w-3xl px-3 sm:px-4 py-6 sm:py-8">
        <FormTahapSatuClient stage={1} project={projectParam} stageId={stageId} />
      </main>
    </div>
  );
}
