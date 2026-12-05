import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { CatalogPage } from "@/features/catalog/components/catalog-page";
import { catalogSearch } from "@/features/catalog/schemas/catalog";

export const Route = createFileRoute("/")({
  component: CatalogPage,
  validateSearch: catalogSearch,
  search: { middlewares: [stripSearchParams(catalogSearch.parse({}))] },
});
