import type { ReactNode } from "react";
import { blocks } from "@/lib/articles";

const gold = "#C9A96E";
const muted = { color: "rgba(245,240,232,0.78)" };

// [текст](ссылка) и **жирный** внутри строки
function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const external = link[2].startsWith("http");
      return (
        <a
          key={i}
          href={link[2]}
          className="underline"
          style={{ color: gold }}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {link[1]}
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} style={{ color: "#F5F0E8" }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    // "3 224 $" не разрывать по строкам
    return part.replace(/(\d) (?=\d{3}\b)/g, "$1\u00a0").replace(/(\d) \$/g, "$1\u00a0$");
  });
}

export default function ArticleBody({ body }: { body: string }) {
  return (
    <div className="space-y-5 text-base leading-relaxed">
      {blocks(body).map((b, i) => {
        if (b.type === "h2")
          return (
            <h2 key={i} className="font-cormorant font-semibold text-3xl pt-4" style={{ color: "#F5F0E8" }}>
              {b.text}
            </h2>
          );
        if (b.type === "h3")
          return (
            <h3 key={i} className="font-cormorant font-semibold text-2xl pt-2" style={{ color: "#F5F0E8" }}>
              {b.text}
            </h3>
          );
        if (b.type === "p")
          return (
            <p key={i} style={muted}>
              {inline(b.text)}
            </p>
          );
        if (b.type === "table")
          return (
            <div key={i} className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <tbody>
                  {b.rows.map((r, ri) => (
                    <tr key={ri} style={{ borderBottom: "1px solid rgba(201,169,110,0.2)" }}>
                      {r.map((c, ci) =>
                        ri === 0 ? (
                          <th key={ci} className="text-start py-2 pe-4 font-semibold" style={{ color: gold }}>
                            {inline(c)}
                          </th>
                        ) : (
                          <td key={ci} className="py-2 pe-4 align-top" style={muted}>
                            {inline(c)}
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        const List = b.type === "ol" ? "ol" : "ul";
        return (
          <List key={i} className={`${b.type === "ol" ? "list-decimal" : "list-disc"} ps-6 space-y-2`} style={muted}>
            {b.items.map((it, ii) => (
              <li key={ii}>{inline(it)}</li>
            ))}
          </List>
        );
      })}
    </div>
  );
}
