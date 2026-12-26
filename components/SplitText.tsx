/**
 * Splits text into masked pieces that rise into place when an ancestor with `data-reveal` enters the viewport.
 * Words by default, as in the reference; letters for the hero name.
 */
export function SplitText({ children, by = "word", pieceClass = "" }: { children: string; by?: "word" | "letter"; pieceClass?: string }) {
  const words = children.split(" ");
  const starts = words.map((_, w) => (by === "word" ? w : words.slice(0, w).join("").length));
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            <span className="word">
              {(by === "word" ? [word] : [...word]).map((piece, i) => (
                <span key={i} className={`piece ${pieceClass}`} style={{ "--i": starts[w] + i } as React.CSSProperties}>
                  {piece}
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
