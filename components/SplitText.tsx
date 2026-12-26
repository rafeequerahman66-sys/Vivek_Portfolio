/** Splits text into masked letters. Reveals when an ancestor with `data-reveal` enters the viewport. */
export function SplitText({ children, charClass = "char" }: { children: string; charClass?: string }) {
  const words = children.split(" ");
  const starts = words.map((_, w) => words.slice(0, w).join("").length);
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            <span className="word">
              {[...word].map((c, i) => (
                <span key={i} className={charClass} style={{ "--i": starts[w] + i } as React.CSSProperties}>
                  {c}
                </span>
              ))}
            </span>
            {w < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </>
  );
}
