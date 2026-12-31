import { cookies } from "next/headers";
import { normalizeProject, type ProjectKey } from "./projects";

export async function dashboardProject(requested?: string): Promise<ProjectKey> {
  const role = (await cookies()).get("role")?.value;
  if (role === "sampoerna") return "sampoerna";
  return normalizeProject(requested);
}

export async function dashboardProjectOrUndefined(requested?: string): Promise<ProjectKey | undefined> {
  const role = (await cookies()).get("role")?.value;
  if (role === "sampoerna") return "sampoerna";
  return requested ? normalizeProject(requested) : undefined;
}

export async function isDashboardProjectLocked(): Promise<boolean> {
  return (await cookies()).get("role")?.value === "sampoerna";
}
