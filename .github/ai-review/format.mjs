// Turns findings into safe Markdown. Used by review.mjs and publish.mjs.
export const oneSpace = (text) => String(text ?? '').replace(/\s+/g, ' ').trim()

// The AI writes this text, so we make it safe before GitHub shows it:
// <button> stays visible instead of becoming HTML, and @name notifies nobody.
// Text inside `backticks` is already safe.
export function safe(text) {
  return oneSpace(text)
    .split(/(`[^`]*`)/)
    .map((part, i) =>
      i % 2 ? part : part.replaceAll('<', '&lt;').replaceAll('@', '@\u200b').replaceAll('|', '\\|'),
    )
    .join('')
}

const code = (text) => `\`${oneSpace(text).replaceAll('`', "'")}\``
const place = (f) => (f.line ? `${f.file}:${f.line}` : f.file)

const issueLink = (f) => (f.issue ? `#${f.issue}${f.issueState === 'closed' ? ' (closed)' : ''}` : '-')

export function details(f) {
  return [
    `- **Confidence:** ${f.confidence}`,
    `- **Category:** ${f.category}`,
    `- **Where:** ${code(place(f))}`,
    `- **Evidence:** ${code(f.evidence)}`,
    `- **Problem:** ${safe(f.problem)}`,
    `- **Impact:** ${safe(f.impact)}`,
    `- **Recommendation:** ${safe(f.recommendation)}`,
    '- **Solved when:**',
    ...(f.acceptance_criteria ?? []).map((item) => `  - ${safe(item)}`),
  ].join('\n')
}

export function toMarkdown(result) {
  if (result.status === 'failed') {
    return `## AI review did not run\n\n${safe(result.error)}\n\nThis does not block the pull request. You can re-run the check later.`
  }
  if (result.status === 'skipped') return '## AI review\n\nNo frontend files to review.'

  const { findings, dropped = [], summary, model, note } = result
  const lines = [`## AI review: ${findings.length || 'no'} finding${findings.length === 1 ? '' : 's'}`, '', safe(summary)]
  if (findings.length) {
    lines.push('', '| Severity | Confidence | Finding | Where | Issue |', '| --- | --- | --- | --- | --- |')
    for (const f of findings) {
      lines.push(`| **${f.severity}** | ${f.confidence} | ${safe(f.title)} | ${code(place(f))} | ${issueLink(f)} |`)
    }
    // A finding with an issue has its details there
    for (const f of findings.filter((item) => !item.issue)) {
      lines.push('', `### [${f.severity.toUpperCase()}] ${safe(f.title)}`, '', details(f))
    }
  }
  if (dropped.length) {
    lines.push('', '### Not counted', '', 'The script could not confirm these against the code, so have a quick look yourself:', '')
    for (const item of dropped) lines.push(`- ${safe(item)}`)
  }
  if (model.includes('lite')) {
    lines.push('', '> **Small backup model used.** It can miss bugs. Re-run the check later for a stronger review.')
  }
  lines.push('', `<sub>Model: ${model}${note ? ` (${safe(note)})` : ''}. The AI can be wrong: check each finding yourself.</sub>`)
  return lines.join('\n')
}
