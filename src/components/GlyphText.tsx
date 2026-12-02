import type { CSSProperties, ReactNode } from "react";

/** Weight 0 (centre) → 1 (edges); outer letters animate later and slower. */
export function outerWeight(index: number, total: number) {
  if (total <= 1) return 0;
  const center = (total - 1) / 2;
  return Math.abs(index - center) / center;
}

/**
 * Splits `text` into masked glyphs grouped by word, so lines only wrap between
 * words. The visual glyphs are hidden from assistive tech; callers must supply
 * the accessible text (e.g. an sr-only copy inside the heading).
 */
export default function GlyphText({
  text,
  className,
  style,
  renderGlyph,
}: {
  text: string;
  className?: string;
  style?: CSSProperties;
  renderGlyph: (char: string, index: number, total: number) => ReactNode;
}) {
  // Separators ("/", "·", "&", "–") stay glued to the previous word so a line never starts with one.
  const words = text
    .split(" ")
    .filter(Boolean)
    .reduce<string[]>((acc, token) => {
      if (acc.length && /^[/·&|–-]$/.test(token)) acc[acc.length - 1] += `\u00a0${token}`;
      else acc.push(token);
      return acc;
    }, []);
  const total = words.reduce((sum, w) => sum + w.length, 0);
  let index = -1;

  return (
    <span aria-hidden="true" className={`glyph-line ${className ?? ""}`} style={style}>
      {words.map((word, wi) => (
        <span key={`${word}-${wi}`} className="glyph-word">
          {Array.from(word).map((char, ci) => {
            index += 1;
            return (
              <span key={ci} className="glyph-mask">
                {renderGlyph(char, index, total)}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
