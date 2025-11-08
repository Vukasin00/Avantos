import { ENV } from "@/lib/env";
import type { BlueprintGraph } from "@/types/graph";

export async function fetchBlueprintGraph(): Promise<BlueprintGraph> {
  const url = `${ENV.API_BASE}/api/v1/${ENV.ORG}/actions/blueprints/${ENV.BLUEPRINT}/graph`;
  const r = await fetch(url);
  if (!r.ok) {
    throw new Error(
      `Failed to fetch blueprint graph: ${r.status} ${r.statusText}`
    );
  }
  return r.json() as Promise<BlueprintGraph>;
}
