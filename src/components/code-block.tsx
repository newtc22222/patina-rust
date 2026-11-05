import { highlight, type TokenKind } from "@/lib/course/highlight";
import { useT } from "@/lib/i18n/use-t";

const kindClass: Record<TokenKind, string> = {
  plain: "text-code-fg",
  key: "text-code-key",
  str: "text-code-str",
  cmt: "text-code-dim",
  num: "text-code-str",
  macro: "text-code-key",
  ty: "text-code-fg italic",
};

export function Highlighted({ code }: { code: string }) {
  const lines = highlight(code);
  return (
    <pre className="max-w-full overflow-x-auto px-4 py-3 text-sm leading-relaxed">
      <code>
        {lines.map((line, index) => (
          <span key={index} className="flex">
            <span className="w-8 shrink-0 select-none text-code-dim tabular-nums">{index + 1}</span>
            <span className="min-w-0 whitespace-pre">
              {line.length === 0
                ? " "
                : line.map((token, tokenIndex) => (
                    <span key={tokenIndex} className={kindClass[token.kind]}>
                      {token.text}
                    </span>
                  ))}
            </span>
          </span>
        ))}
      </code>
    </pre>
  );
}

export function CodeBlock({ code, caption, out }: { code: string; caption?: string; out?: string }) {
  const t = useT();
  return (
    <figure className="max-w-full overflow-hidden rounded-md bg-code text-code-fg">
      {caption ? (
        <figcaption className="border-b border-code-line px-4 py-2 font-mono text-xs text-code-dim">
          {caption}
        </figcaption>
      ) : null}
      <Highlighted code={code} />
      {out ? (
        <div className="border-t border-code-line px-4 py-3">
          <p className="font-mono text-xs text-code-dim">{t("prints")}</p>
          <pre className="mt-1 whitespace-pre-wrap text-sm text-code-fg">{out}</pre>
        </div>
      ) : null}
    </figure>
  );
}
