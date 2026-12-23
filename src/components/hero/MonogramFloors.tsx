import { FLOORS, sliceM } from "@/lib/sculpture";

/** A escultura vista de frente, em SVG: um M feito de andares. */
export function MonogramFloors({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 116" className={className} fill="currentColor" aria-hidden>
      {Array.from({ length: FLOORS }, (_, floor) =>
        sliceM(floor / (FLOORS - 1)).map(([start, end]) => (
          <rect
            key={`${floor}-${start}`}
            x={(start * 100).toFixed(2)}
            y={(114 - floor * 3.05).toFixed(2)}
            width={((end - start) * 100).toFixed(2)}
            height="1.9"
          />
        )),
      )}
    </svg>
  );
}
