export function truncateText(text, limit = 100) {
  if (text.length <= limit) return text

  return text.substring(0, limit) + '...'
}

export function generateCaseId() {
  return `CASE-${Date.now()}`
}

export function generateFIRId() {
  return `FIR-${Date.now()}`
}