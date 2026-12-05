import { queryOptions } from "@tanstack/react-query";
import { catalogSchema } from "../schemas/catalog";

const catalogBase = new URL(import.meta.env.BASE_URL + "catalog/", window.location.origin);
export const catalogUrl = new URL("skills.json", catalogBase);

export const catalogQuery = queryOptions({
  queryKey: ["skill-catalog"],
  staleTime: Infinity,
  queryFn: async ({ signal }) => {
    const response = await fetch(catalogUrl, { signal });
    if (!response.ok) throw new Error("No se pudo cargar el catálogo.");
    return catalogSchema.parse(await response.json());
  },
});

export function downloadUrl(agent: "codex" | "claude", id = "todas") {
  return new URL(`downloads/${agent}/${encodeURIComponent(id)}.zip`, catalogBase).href;
}
