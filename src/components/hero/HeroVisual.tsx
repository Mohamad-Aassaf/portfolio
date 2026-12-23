"use client";

import { useInView, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { MonogramFloors } from "./MonogramFloors";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function supportsWebGL() {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

/**
 * Carrega o 3D depois do resto da página. Enquanto ele não chega (ou se o
 * navegador não tiver WebGL), aparece a versão em SVG da mesma escultura.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (!supportsWebGL()) return;
    const timer = setTimeout(() => setLoad(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={ref} aria-hidden className="relative h-full w-full">
      <MonogramFloors
        className={`absolute inset-0 m-auto h-[48%] text-blue transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-50"}`}
      />
      {load && <HeroScene active={inView} still={Boolean(reduced)} onReady={handleReady} />}
    </div>
  );
}
