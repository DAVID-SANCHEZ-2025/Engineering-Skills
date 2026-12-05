import { createFileRoute } from "@tanstack/react-router";
import { ReferencesPage } from "@/features/catalog/components/references-page";

export const Route = createFileRoute("/referencias")({ component: ReferencesPage });
