import { createFileRoute } from "@tanstack/react-router";
import { Guide } from "@/features/catalog/components/guide";

export const Route = createFileRoute("/guia")({ component: Guide });
