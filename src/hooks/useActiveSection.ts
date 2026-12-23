"use client";

import { useEffect, useState } from "react";

/** Id da seção que está no meio da tela. */
export function useActiveSection(ids: readonly string[], pathname: string) {
  const [active, setActive] = useState("");

  useEffect(() => {
    setActive("");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids, pathname]);

  return active;
}
