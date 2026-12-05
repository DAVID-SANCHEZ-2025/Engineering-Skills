import { Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function RouteIllustration() {
  return (
    <svg viewBox="0 0 360 272" className="mx-auto h-auto w-full max-w-72 sm:max-w-90" aria-hidden="true" focusable="false">
      <rect x="26" y="30" width="308" height="212" rx="34" fill="var(--color-muted)" />
      <path d="M52 74h34m-17-17v34m228 100h22m-11-11v22M291 55h16m-8-8v16" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" opacity=".45" />
      <path d="M59 181h49m-49 11h29m191-95h30m-20 10h20" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" opacity=".3" />
      <rect x="76" y="68" width="200" height="138" rx="16" fill="var(--color-card)" stroke="var(--color-border)" strokeWidth="2" />
      <path d="M77 104h198" stroke="var(--color-border)" strokeWidth="2" />
      <g fill="var(--color-accent)">
        <circle cx="96" cy="86" r="3" />
        <circle cx="108" cy="86" r="3" opacity=".65" />
        <circle cx="120" cy="86" r="3" opacity=".35" />
      </g>
      <path d="m99 124 8 7-8 7m16 0h13m-29 19h72m-72 14h48" fill="none" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <g className="motion-safe:animate-[not-found-scan_2.1s_ease-in-out_2]">
        <path d="m235 171 33 33" stroke="var(--color-primary)" strokeWidth="12" strokeLinecap="round" />
        <circle cx="215" cy="151" r="32" fill="var(--color-card)" stroke="var(--color-primary)" strokeWidth="5" />
        <path d="m207 143 16 16m0-16-16 16" stroke="var(--color-accent)" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function NotFound() {
  return (
    <Card className="mx-auto mt-2 grid max-w-5xl items-center gap-5 rounded-3xl border-border p-5 shadow-sm sm:mt-6 sm:gap-8 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:p-12">
      <div className="text-center lg:text-left">
        <p className="font-mono text-sm font-semibold tracking-wider text-accent">Error 404</p>
        <h1 className="mt-3 text-3xl leading-tight font-bold tracking-tight sm:text-5xl">Página no encontrada</h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground lg:mx-0">
          Revisa la dirección o vuelve al catálogo para encontrar la skill que buscas.
        </p>
        <div className="mt-6 grid gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start">
          <Button asChild>
            <Link to="/" search={{}}><ArrowLeft size={16} aria-hidden /> Volver al catálogo</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/guia"><BookOpen size={16} aria-hidden /> Ver guía</Link>
          </Button>
        </div>
      </div>
      <RouteIllustration />
    </Card>
  );
}
