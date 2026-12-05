import { Link, Outlet } from "@tanstack/react-router";
import { ExternalLink, Layers3, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <Link to="/" search={{}} activeOptions={{ exact: true, includeSearch: false }} className="nav-link" onClick={onNavigate}>Catálogo</Link>
      <Link to="/guia" className="nav-link" onClick={onNavigate}>Guía</Link>
      <Link to="/referencias" className="nav-link" onClick={onNavigate}>Referencias</Link>
      <a href="https://github.com/DAVID-SANCHEZ-2025/Engineering-Skills" className="nav-link inline-flex items-center gap-1" onClick={onNavigate}><ExternalLink size={16} aria-hidden /> GitHub</a>
    </>
  );
}

export function Base() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const MenuIcon = menuOpen ? X : Menu;

  function closeMenu() {
    setMenuOpen(false);
    menuTrigger.current?.focus();
  }

  return (
    <>
      <header className="border-b border-border bg-card">
        <Collapsible open={menuOpen} onOpenChange={setMenuOpen} onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            event.preventDefault();
            closeMenu();
          }
        }}>
          <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:px-6 md:gap-5 md:py-4">
            <Link to="/" search={{}} onClick={() => setMenuOpen(false)} className="mr-auto inline-flex min-w-0 items-center gap-2 text-sm font-bold sm:text-base">
              <Layers3 size={20} className="shrink-0 text-accent" aria-hidden /> Engineering Skills
            </Link>
            <nav aria-label="Navegación principal" className="hidden items-center gap-5 md:flex">
              <NavigationLinks />
            </nav>
            <ThemeToggle />
            <CollapsibleTrigger asChild>
              <Button ref={menuTrigger} type="button" variant="ghost" className="size-10 shrink-0 px-0 text-accent md:hidden" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}>
                <MenuIcon size={24} aria-hidden />
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent className="border-t border-border md:hidden">
            <nav aria-label="Navegación móvil" className="mx-auto grid gap-1 px-4 py-2 [&_.nav-link]:flex [&_.nav-link]:min-h-11 [&_.nav-link]:items-center [&_.nav-link]:px-3 [&_.nav-link]:hover:bg-muted">
              <NavigationLinks onNavigate={closeMenu} />
            </nav>
          </CollapsibleContent>
        </Collapsible>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10"><Outlet /></main>
    </>
  );
}
