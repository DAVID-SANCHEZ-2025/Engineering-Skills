import { create } from "zustand";
import { persist } from "zustand/middleware";
import { z } from "zod";
import { skillId } from "../schemas/catalog";

interface Favorites {
  ids: string[];
  toggle: (id: string) => void;
}

const savedFavorites = z.object({ ids: z.array(skillId) });

export const useFavorites = create<Favorites>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) => set(({ ids }) => ({
        ids: ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
      })),
    }),
    {
      name: "engineering-skills-favorites",
      merge: (saved, current) => {
        const result = savedFavorites.safeParse(saved);
        return result.success ? { ...current, ...result.data } : current;
      },
    },
  ),
);
