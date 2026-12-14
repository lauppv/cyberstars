// A caption of an embedded lesson's block, its `code` shown as code
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`\n]+`)/).map((piece, i) =>
        /^`[^`]+`$/.test(piece) ? (
          <code
            key={i}
            className="font-mono text-[12.5px] px-1 py-px rounded bg-[var(--surface2)] text-[var(--text)]"
          >
            {piece.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{piece}</span>
        ),
      )}
    </>
  );
}
