"use client";

import { useState } from "react";
import { projects, type ProjectType } from "@/content/site-content";
import { Chip } from "@/components/ui/Chip";

const filters: Array<"All" | ProjectType> = ["All", "Corporate", "Private", "Festival"];

/** Interactive filter chips with counts, to check the active state and hover. */
export function KitChips({ variant = "outline" }: { variant?: "outline" | "night" }) {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  return (
    <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
      {filters.map((f) => (
        <Chip
          key={f}
          variant={variant}
          active={active === f}
          count={f === "All" ? projects.length : projects.filter((p) => p.type === f).length}
          onClick={() => setActive(f)}
        >
          {f}
        </Chip>
      ))}
    </div>
  );
}
