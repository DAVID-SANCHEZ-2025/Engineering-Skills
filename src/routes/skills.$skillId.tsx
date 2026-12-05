import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { Details, DetailsError } from "@/features/catalog/components/details";
import { catalogSearch } from "@/features/catalog/schemas/catalog";

export const Route = createFileRoute("/skills/$skillId")({
  component: Details,
  errorComponent: DetailsError,
  validateSearch: catalogSearch,
  search: { middlewares: [stripSearchParams(catalogSearch.parse({}))] },
});
