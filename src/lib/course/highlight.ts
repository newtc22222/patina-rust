export type TokenKind = "plain" | "key" | "str" | "cmt" | "num" | "macro" | "ty";

export type Token = { kind: TokenKind; text: string };

const KEYWORDS = new Set([
  "as",
  "async",
  "await",
  "break",
  "const",
  "continue",
  "crate",
  "dyn",
  "else",
  "enum",
  "extern",
  "false",
  "fn",
  "for",
  "if",
  "impl",
  "in",
  "let",
  "loop",
  "match",
  "mod",
  "move",
  "mut",
  "pub",
  "ref",
  "return",
  "self",
  "Self",
  "static",
  "struct",
  "super",
  "trait",
  "true",
  "type",
  "unsafe",
  "use",
  "where",
  "while",
]);

const PRIMS = new Set([
  "bool",
  "char",
  "f32",
  "f64",
  "i8",
  "i16",
  "i32",
  "i64",
  "i128",
  "isize",
  "str",
  "u8",
  "u16",
  "u32",
  "u64",
  "u128",
  "usize",
]);

function push(tokens: Token[], kind: TokenKind, text: string) {
  if (!text) return;
  const last = tokens[tokens.length - 1];
  if (last && last.kind === kind) last.text += text;
  else tokens.push({ kind, text });
}

function highlightLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < line.length) {
    if (line.startsWith("//", i)) {
      push(tokens, "cmt", line.slice(i));
      break;
    }
    const ch = line[i] ?? "";
    if (ch === '"') {
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === "\\") {
          j += 2;
          continue;
        }
        if (line[j] === '"') {
          j += 1;
          break;
        }
        j += 1;
      }
      push(tokens, "str", line.slice(i, j));
      i = j;
      continue;
    }
    if (ch === "'") {
      if (line[i + 1] === "\\" && line[i + 3] === "'") {
        push(tokens, "str", line.slice(i, i + 4));
        i += 4;
        continue;
      }
      if (line[i + 2] === "'" && line[i + 1] !== "\\") {
        push(tokens, "str", line.slice(i, i + 3));
        i += 3;
        continue;
      }
      if (/[A-Za-z_]/.test(line[i + 1] ?? "")) {
        let j = i + 1;
        while (/[A-Za-z0-9_]/.test(line[j] ?? "")) j += 1;
        push(tokens, "ty", line.slice(i, j));
        i = j;
        continue;
      }
    }
    if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1] ?? ""))) {
      let j = i;
      while (/[0-9_]/.test(line[j] ?? "")) j += 1;
      if (line[j] === "." && /[0-9]/.test(line[j + 1] ?? "")) {
        j += 1;
        while (/[0-9_]/.test(line[j] ?? "")) j += 1;
      }
      push(tokens, "num", line.slice(i, j));
      i = j;
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (/[A-Za-z0-9_]/.test(line[j] ?? "")) j += 1;
      const word = line.slice(i, j);
      if (line[j] === "!" && line[j + 1] !== "=") {
        push(tokens, "macro", word + "!");
        i = j + 1;
        continue;
      }
      if (KEYWORDS.has(word)) push(tokens, "key", word);
      else if (PRIMS.has(word) || /^[A-Z]/.test(word)) push(tokens, "ty", word);
      else push(tokens, "plain", word);
      i = j;
      continue;
    }
    push(tokens, "plain", ch);
    i += 1;
  }
  return tokens;
}

export function highlight(code: string): Token[][] {
  const trimmed = code.replace(/\n$/, "");
  return trimmed.split("\n").map(highlightLine);
}
