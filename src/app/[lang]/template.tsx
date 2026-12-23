import type { ReactNode } from "react";

/** O template é recriado a cada navegação, então a transição toca de novo. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
