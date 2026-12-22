import type { Language } from './curriculum'

export interface CodeSuggestion {
  label: string
  insertText: string
  detail: string
}

export interface CodeCompletion {
  prefix: string
  start: number
  end: number
  suggestions: CodeSuggestion[]
}

const commonSuggestions: Record<Language, CodeSuggestion[]> = {
  Rust: [
    { label: 'fn', insertText: 'fn ', detail: 'Function declaration' },
    { label: 'let', insertText: 'let ', detail: 'Variable binding' },
    { label: 'mut', insertText: 'mut', detail: 'Mutable binding' },
    { label: 'match', insertText: 'match ', detail: 'Pattern matching' },
    { label: 'Option', insertText: 'Option', detail: 'Standard library type' },
    { label: 'Result', insertText: 'Result', detail: 'Standard library type' },
    { label: 'Some', insertText: 'Some', detail: 'Option variant' },
    { label: 'None', insertText: 'None', detail: 'Option variant' },
    { label: 'Vec', insertText: 'Vec', detail: 'Standard library collection' },
    { label: 'String', insertText: 'String', detail: 'Owned UTF-8 string' },
    { label: 'HashMap', insertText: 'HashMap', detail: 'Standard library collection' },
    { label: 'println!', insertText: 'println!()', detail: 'Print a line' },
  ],
  Java: [
    { label: 'public', insertText: 'public ', detail: 'Access modifier' },
    { label: 'static', insertText: 'static ', detail: 'Class member modifier' },
    { label: 'class', insertText: 'class ', detail: 'Class declaration' },
    { label: 'return', insertText: 'return ', detail: 'Return from a method' },
    { label: 'new', insertText: 'new ', detail: 'Create an object' },
    { label: 'List', insertText: 'List', detail: 'Collection interface' },
    { label: 'Map', insertText: 'Map', detail: 'Collection interface' },
    { label: 'Optional', insertText: 'Optional', detail: 'Standard library type' },
    { label: 'OptionalInt', insertText: 'OptionalInt', detail: 'Primitive optional type' },
    { label: 'String', insertText: 'String', detail: 'Standard library type' },
    { label: 'Arrays', insertText: 'Arrays', detail: 'Standard library utility' },
    { label: 'ArrayList', insertText: 'ArrayList', detail: 'Standard library collection' },
    { label: 'HashMap', insertText: 'HashMap', detail: 'Standard library collection' },
    { label: 'System', insertText: 'System', detail: 'Standard library class' },
  ],
}

function getApiSuggestions(apis: string[]): CodeSuggestion[] {
  return apis.flatMap((api) => {
    const identifiers = api.match(/[A-Za-z_]\w*/g) ?? []
    return identifiers.map((identifier) => ({
      label: identifier,
      insertText: api.includes(`${identifier}()`)
        ? `${identifier}()`
        : identifier,
      detail: `Challenge API: ${api}`,
    }))
  })
}

function getDeclaredType(language: Language, code: string, name: string) {
  if (language === 'Rust') {
    const annotation = new RegExp(
      `\\b${name}\\s*:\\s*([^,)=;\\n]+)`,
    ).exec(code)?.[1]
    if (annotation) return annotation.trim()
    if (
      new RegExp(
        `\\blet\\s+(?:mut\\s+)?${name}\\s*=\\s*(?:vec!\\[|Vec::(?:new|with_capacity))`,
      ).test(code)
    ) {
      return 'Vec'
    }
    return ''
  }

  const declaration = new RegExp(
    `(?:^|[;{}(,]\\s*|\\n\\s*)([A-Za-z_$][\\w.$]*(?:\\s*<[^;=()]+>)?(?:\\[\\])*)\\s+${name}\\b`,
  ).exec(code)?.[1]
  if (declaration) return declaration.trim()
  if (new RegExp(`\\b${name}\\s*=\\s*new\\s+ArrayList\\b`).test(code)) {
    return 'ArrayList'
  }
  if (new RegExp(`\\b${name}\\s*=\\s*new\\s+HashMap\\b`).test(code)) {
    return 'HashMap'
  }
  return ''
}

function membersForType(language: Language, type: string): CodeSuggestion[] | null {
  const normalized = type.replace(/\s/g, '').toLowerCase()
  let typeLabel = type
  let methods: string[] = []

  if (language === 'Rust') {
    if (normalized.includes('iterator')) {
      typeLabel = 'Iterator'
      methods = [
        'max()', 'min()', 'max_by()', 'max_by_key()', 'min_by()', 'min_by_key()',
        'map()', 'filter()', 'find()', 'collect()', 'fold()', 'sum()', 'product()',
      ]
    } else if (normalized.includes('option<')) {
      typeLabel = 'Option'
      methods = ['map()', 'and_then()', 'unwrap_or()', 'is_some()', 'is_none()']
    } else if (normalized.includes('result<')) {
      typeLabel = 'Result'
      methods = ['map()', 'map_err()', 'and_then()', 'is_ok()', 'is_err()']
    } else if (normalized.includes('hashmap<')) {
      typeLabel = 'HashMap'
      methods = ['get()', 'insert()', 'remove()', 'contains_key()', 'entry()', 'len()']
    } else if (normalized.includes('string') || normalized.includes('&str')) {
      typeLabel = 'String'
      methods = ['push_str()', 'push()', 'chars()', 'bytes()', 'len()', 'contains()', 'trim()']
    } else if (normalized.includes('vec<')) {
      typeLabel = 'Vec'
      methods = ['iter()', 'iter_mut()', 'push()', 'pop()', 'len()', 'is_empty()', 'get()']
    } else if (normalized.includes('[')) {
      typeLabel = 'slice'
      methods = ['iter()', 'iter_mut()', 'len()', 'is_empty()', 'first()', 'last()', 'get()', 'contains()']
    }
  } else if (normalized.includes('optionalint') || normalized.includes('optionallong')) {
    typeLabel = 'OptionalInt'
    methods = ['isPresent()', 'getAsInt()', 'orElse()', 'ifPresent()', 'stream()']
  } else if (normalized.includes('optional')) {
    typeLabel = 'Optional'
    methods = ['isPresent()', 'isEmpty()', 'orElse()', 'orElseGet()', 'map()', 'ifPresent()']
  } else if (normalized.includes('intstream')) {
    typeLabel = 'IntStream'
    methods = ['filter()', 'map()', 'max()', 'min()', 'sum()', 'average()', 'toArray()', 'count()']
  } else if (normalized.includes('stream')) {
    typeLabel = 'Stream'
    methods = ['filter()', 'map()', 'distinct()', 'sorted()', 'collect()', 'forEach()', 'count()', 'reduce()']
  } else if (normalized.includes('map')) {
    typeLabel = 'Map'
    methods = ['get()', 'put()', 'containsKey()', 'entrySet()', 'keySet()', 'values()', 'remove()']
  } else if (normalized.includes('list') || normalized.includes('collection')) {
    typeLabel = 'List'
    methods = ['size()', 'isEmpty()', 'get()', 'add()', 'contains()', 'stream()', 'remove()']
  } else if (normalized.includes('string')) {
    typeLabel = 'String'
    methods = ['length()', 'isEmpty()', 'charAt()', 'substring()', 'contains()', 'chars()', 'split()']
  } else if (normalized.endsWith('[]')) {
    typeLabel = 'array'
    methods = ['length']
  }

  if (methods.length === 0) return null
  return methods.map((method) => ({
    label: method.replace(/\(\)$/, ''),
    insertText: method,
    detail: `${typeLabel} member`,
  }))
}

function getMemberSuggestions(
  language: Language,
  code: string,
  beforePrefix: string,
): CodeSuggestion[] | null {
  const expression = beforePrefix.trimEnd().slice(0, -1).trimEnd()
  const iteratorAdapters = new Set([
    'copied', 'enumerate', 'filter', 'flat_map', 'into_iter', 'iter', 'map',
    'skip', 'take',
  ])
  const calledMethod = expression.match(/\.([A-Za-z_]\w*)\(\)$/)?.[1]

  if (calledMethod && iteratorAdapters.has(calledMethod)) {
    return membersForType(language, 'Iterator')
      ?? (language === 'Rust'
        ? [
            'map()', 'filter()', 'find()', 'max()', 'min()', 'copied()',
            'collect()', 'fold()', 'enumerate()', 'sum()',
          ].map((method) => ({
            label: method.replace(/\(\)$/, ''),
            insertText: method,
            detail: 'Iterator member',
          }))
        : null)
  }
  if (language === 'Java' && /\.stream\(\)$/.test(expression)) {
    return membersForType(language, 'Stream')
  }
  if (language === 'Java' && /\.mapToInt\([^)]*\)$/.test(expression)) {
    return membersForType(language, 'IntStream')
  }

  const receiver = expression.match(/([A-Za-z_]\w*)$/)?.[1]
  if (!receiver) return null
  const type = getDeclaredType(language, code, receiver)
  return type ? membersForType(language, type) : null
}

export function getCodeCompletion(
  language: Language,
  apis: string[],
  code: string,
  cursorPosition: number,
): CodeCompletion {
  const cursor = Math.max(0, Math.min(cursorPosition, code.length))
  const beforeCursor = code.slice(0, cursor)
  const prefix = beforeCursor.match(/[A-Za-z_]\w*$/)?.[0] ?? ''
  const start = cursor - prefix.length
  const suffix = code.slice(cursor).match(/^\w*/)?.[0] ?? ''
  const end = cursor + suffix.length
  const beforePrefix = code.slice(0, start)
  const isMemberAccess = beforePrefix.trimEnd().endsWith('.')

  if (!isMemberAccess && prefix.length < 2) {
    return { prefix, start, end, suggestions: [] }
  }

  const contextualSuggestions = isMemberAccess
    ? getMemberSuggestions(language, code, beforePrefix)
    : null
  const candidates = contextualSuggestions
    ?? (isMemberAccess
      ? getApiSuggestions(apis)
      : [...getApiSuggestions(apis), ...commonSuggestions[language]])
  const seen = new Set<string>()
  const suggestions = candidates.filter((candidate) => {
    const key = candidate.label.toLowerCase()
    if (
      !candidate.label.toLowerCase().startsWith(prefix.toLowerCase()) ||
      Math.max(candidate.label.length, candidate.insertText.length) <= prefix.length ||
      seen.has(key)
    ) {
      return false
    }
    seen.add(key)
    return true
  }).slice(0, 8)

  return { prefix, start, end, suggestions }
}
