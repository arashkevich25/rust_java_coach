import { forwardRef } from 'react'
import type { Language } from './curriculum'

export type SyntaxTokenKind =
  | 'annotation'
  | 'comment'
  | 'function'
  | 'keyword'
  | 'literal'
  | 'macro'
  | 'number'
  | 'plain'
  | 'string'
  | 'type'

export interface SyntaxToken {
  text: string
  kind: SyntaxTokenKind
}

const keywords: Record<Language, ReadonlySet<string>> = {
  Rust: new Set([
    'as', 'async', 'await', 'break', 'const', 'continue', 'crate', 'dyn',
    'else', 'enum', 'extern', 'fn', 'for', 'if', 'impl', 'in', 'let',
    'loop', 'match', 'mod', 'move', 'mut', 'pub', 'ref', 'return', 'self',
    'Self', 'static', 'struct', 'super', 'trait', 'type', 'unsafe', 'use',
    'where', 'while',
  ]),
  Java: new Set([
    'abstract', 'assert', 'break', 'case', 'catch', 'class', 'const',
    'continue', 'default', 'do', 'else', 'enum', 'extends', 'final',
    'finally', 'for', 'if', 'implements', 'import', 'instanceof',
    'interface', 'module', 'native', 'new', 'package', 'permits', 'private',
    'protected', 'public', 'record', 'requires', 'return', 'sealed', 'static',
    'strictfp', 'super', 'switch', 'synchronized', 'this', 'throw', 'throws',
    'transient', 'try', 'var', 'volatile', 'while', 'yield',
  ]),
}

const primitiveTypes = new Set([
  'bool', 'boolean', 'byte', 'char', 'double', 'f32', 'f64', 'float', 'i8',
  'i16', 'i32', 'i64', 'i128', 'int', 'isize', 'long', 'short', 'str', 'u8',
  'u16', 'u32', 'u64', 'u128', 'usize', 'void',
])

const tokenPattern =
  /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"""[\s\S]*?"""|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@\w+|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?\b/g

export function tokenizeCode(code: string, language: Language): SyntaxToken[] {
  const tokens: SyntaxToken[] = []
  let position = 0
  let match: RegExpExecArray | null

  while ((match = tokenPattern.exec(code)) !== null) {
    const text = match[0]
    const start = match.index
    if (start > position) {
      tokens.push({ text: code.slice(position, start), kind: 'plain' })
    }

    let kind: SyntaxTokenKind = 'plain'
    if (text.startsWith('//') || text.startsWith('/*')) {
      kind = 'comment'
    } else if (text.startsWith('"') || text.startsWith("'")) {
      kind = 'string'
    } else if (text.startsWith('@')) {
      kind = 'annotation'
    } else if (/^\d/.test(text)) {
      kind = 'number'
    } else if (keywords[language].has(text)) {
      kind = 'keyword'
    } else if (['true', 'false', 'null', 'None'].includes(text)) {
      kind = 'literal'
    } else if (primitiveTypes.has(text) || /^[A-Z]/.test(text)) {
      kind = 'type'
    } else if (/^\s*!/.test(code.slice(start + text.length))) {
      kind = 'macro'
    } else if (/^\s*\(/.test(code.slice(start + text.length))) {
      kind = 'function'
    }

    tokens.push({ text, kind })
    position = start + text.length
  }

  if (position < code.length) {
    tokens.push({ text: code.slice(position), kind: 'plain' })
  }
  return tokens
}

interface Props {
  code: string
  language: Language
}

const SyntaxHighlight = forwardRef<HTMLPreElement, Props>(
  function SyntaxHighlight({ code, language }, ref) {
    return (
      <pre className="code-editor-highlight" aria-hidden="true" ref={ref}>
        {tokenizeCode(code, language).map((token, index) =>
          token.kind === 'plain' ? (
            token.text
          ) : (
            <span className={`syntax-${token.kind}`} key={index}>
              {token.text}
            </span>
          ),
        )}
      </pre>
    )
  },
)

export default SyntaxHighlight
