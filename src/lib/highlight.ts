/** 极简 TS 代码着色：不引第三方库，够用即可 */

export type TokenKind = 'kw' | 'str' | 'com' | 'num' | 'type' | 'fn' | 'plain';

export interface Token {
  text: string;
  kind: TokenKind;
}

const KEYWORDS = new Set([
  'abstract', 'as', 'async', 'await', 'break', 'case', 'catch', 'class', 'const',
  'constructor', 'continue', 'default', 'delete', 'do', 'else', 'enum', 'export',
  'extends', 'false', 'finally', 'for', 'from', 'function', 'get', 'if',
  'implements', 'import', 'in', 'instanceof', 'interface', 'is', 'keyof', 'let',
  'new', 'null', 'of', 'private', 'protected', 'public', 'readonly', 'return',
  'satisfies', 'set', 'static', 'super', 'switch', 'this', 'throw', 'true', 'try',
  'type', 'typeof', 'undefined', 'void', 'while', 'yield',
]);

// 注释 / 字符串 / 数字 / 标识符 / 空白 / 其余单字符
const TOKEN_RE =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\[\s\S]|[^\\`])*`|'(?:\\.|[^\\'\n])*'|"(?:\\.|[^\\"\n])*")|(\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|(\s+)|([\s\S])/g;

export function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  TOKEN_RE.lastIndex = 0;
  for (let m = TOKEN_RE.exec(code); m !== null; m = TOKEN_RE.exec(code)) {
    const [text, comment, str, num, ident] = m;
    if (comment !== undefined) {
      tokens.push({ text, kind: 'com' });
    } else if (str !== undefined) {
      tokens.push({ text, kind: 'str' });
    } else if (num !== undefined) {
      tokens.push({ text, kind: 'num' });
    } else if (ident !== undefined) {
      const rest = code.slice(TOKEN_RE.lastIndex);
      const kind: TokenKind = KEYWORDS.has(ident)
        ? 'kw'
        : /^[A-Z]/.test(ident)
          ? 'type'
          : /^\s*\(/.test(rest)
            ? 'fn'
            : 'plain';
      tokens.push({ text, kind });
    } else {
      // 空白与其他单字符：原样输出
      tokens.push({ text, kind: 'plain' });
    }
  }
  return tokens;
}
