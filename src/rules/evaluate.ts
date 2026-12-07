type Token = number | "+" | "-" | "*" | "/" | "(" | ")";

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];
    if (ch === " " || ch === "\t") {
      i += 1;
    } else if ("+-*/()".includes(ch)) {
      tokens.push(ch as Token);
      i += 1;
    } else if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < input.length && /[0-9.]/.test(input[j])) j += 1;
      tokens.push(Number(input.slice(i, j)));
      i = j;
    } else {
      throw new Error(`Unsupported character in expression: ${ch}`);
    }
  }

  return tokens;
}

export function evaluateRule(expression: string): number {
  const tokens = tokenize(expression);
  let pos = 0;

  function parseExpression(): number {
    let value = parseTerm();
    while (tokens[pos] === "+" || tokens[pos] === "-") {
      const op = tokens[pos++] as "+" | "-";
      const rhs = parseTerm();
      value = op === "+" ? value + rhs : value - rhs;
    }
    return value;
  }

  function parseTerm(): number {
    let value = parseFactor();
    while (tokens[pos] === "*" || tokens[pos] === "/") {
      const op = tokens[pos++] as "*" | "/";
      const rhs = parseFactor();
      if (op === "/" && rhs === 0) throw new Error("Division by zero");
      value = op === "*" ? value * rhs : value / rhs;
    }
    return value;
  }

  function parseFactor(): number {
    const token = tokens[pos];
    if (token === "-") {
      pos += 1;
      return -parseFactor();
    }
    if (token === "(") {
      pos += 1;
      const value = parseExpression();
      if (tokens[pos] !== ")") throw new Error("Missing closing parenthesis");
      pos += 1;
      return value;
    }
    if (typeof token === "number") {
      pos += 1;
      return token;
    }
    throw new Error("Unexpected token in expression");
  }

  const result = parseExpression();
  if (pos !== tokens.length) {
    throw new Error("Unexpected trailing tokens in expression");
  }
  return result;
}
