const BOLD = /\*\*(.+?)\*\*/g

/** Splits "**Title** text" into parts, so the text is rendered without v-html. */
export function parseRichText(text) {
  const parts = []
  let position = 0
  for (const match of text.matchAll(BOLD)) {
    if (match.index > position) parts.push({ text: text.slice(position, match.index), bold: false })
    parts.push({ text: match[1], bold: true })
    position = match.index + match[0].length
  }
  if (position < text.length) parts.push({ text: text.slice(position), bold: false })
  return parts
}

/** The first bold text is the recipe title; otherwise the first line is used. */
export function extractTitle(text) {
  const title = parseRichText(text).find(({ bold }) => bold)?.text ?? text.trim().split('\n')[0]
  return title.slice(0, 80)
}
