/** Abertura curta: o monograma e uma linha que se desenha. */
export function Intro() {
  return (
    <div aria-hidden className="curtain">
      <div className="w-40">
        <p className="font-display text-5xl font-bold tracking-tight">
          MA<span className="text-sky">.</span>
        </p>
        <div className="mt-4 h-px origin-left bg-sky [animation:draw-line_0.7s_var(--ease-cinema)_both]" />
      </div>
    </div>
  );
}
