/** Turns the text from the admin into headings ("# "), lists ("- ") and paragraphs. */
export function PolicyText({ text }: { text: string }) {
  const blocks: { type: "h2" | "ul" | "p"; lines: string[] }[] = [];
  let open = false; // whether the next line continues the last block
  for (const line of text.split("\n").map((l) => l.trim())) {
    const type = /^#+ /.test(line) ? "h2" : /^[-•] /.test(line) ? "ul" : "p";
    const last = blocks.at(-1);
    if (!line) open = false;
    else if (open && last?.type === type) last.lines.push(line);
    else blocks.push({ type, lines: [type === "ul" ? line : line.replace(/^#+ /, "")] });
    if (line) open = type !== "h2";
  }
  return blocks.map(({ type, lines }, i) => {
    if (type === "h2") return <h2 key={i}>{lines[0]}</h2>;
    if (type === "ul") return <ul key={i}>{lines.map((l, n) => <li key={n}>{l.slice(2)}</li>)}</ul>;
    return <p key={i}>{lines.join("\n")}</p>;
  });
}
