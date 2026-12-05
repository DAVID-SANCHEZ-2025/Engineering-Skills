import { Moon, Sun } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const storageKey = "engineering-skills-theme";
type Theme = "light" | "dark";

function readTheme(): Theme {
  try {
    return localStorage.getItem(storageKey) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const nextTheme = theme === "light" ? "dark" : "light";
  const label = nextTheme === "light" ? "Activar modo claro" : "Activar modo oscuro";
  const Icon = nextTheme === "light" ? Sun : Moon;

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    setTheme(nextTheme);
    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch {
      // El tema sigue activo durante la sesión si el almacenamiento está bloqueado.
    }
  }

  return (
    <Button type="button" variant="outline" className="size-10 shrink-0 px-0" aria-label={label} title={label} onClick={toggleTheme}>
      <Icon size={18} aria-hidden />
    </Button>
  );
}
