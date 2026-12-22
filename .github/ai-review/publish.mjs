// Creates the issues and writes the summary comment. There is no AI here and no AI key.
import { details, oneSpace, toMarkdown } from './format.mjs'
import { BOT, findOurIssues, github, githubList, hide } from './github.mjs'

const MARK = '<!-- ai-review-summary -->'
const MAX_NEW_ISSUES = 10 // a safety limit for one run
const COLORS = { critical: 'b60205', high: 'd93f0b', medium: 'fbca04' }

const { GITHUB_REPOSITORY, GITHUB_SERVER_URL, PR_NUMBER, HEAD_SHA, RESULT } = process.env

// The rule for creating an issue. Everything else stays in the comment only
const needsIssue = (f) => f.confidence === 'high' && f.severity in COLORS

// Is this finding already an issue? First we trust the number the AI gave, if it is really ours.
// If it gave none, we compare the file, the category and the quoted code.
function findIssue(finding, issues) {
  const claimed = issues.find((issue) => issue.number === finding.existing_issue)
  if (claimed) return claimed
  const evidence = oneSpace(finding.evidence)
  return issues.find((issue) => {
    const old = oneSpace(issue.evidence)
    return (
      issue.file === finding.file &&
      issue.category === finding.category &&
      old !== '' &&
      (old.includes(evidence) || evidence.includes(old))
    )
  })
}

async function ensureLabel(name, color) {
  try {
    await github('POST', '/labels', { name, color })
  } catch (error) {
    if (!error.message.includes('HTTP 422')) throw error // 422: the label is already there
  }
}

async function createIssue(f) {
  const labels = { 'ai-review': '5319e7', [`severity: ${f.severity}`]: COLORS[f.severity], [`pr-${PR_NUMBER}`]: 'c5def5' }
  for (const [name, color] of Object.entries(labels)) await ensureLabel(name, color)

  const { file, category, evidence, severity } = f
  const link = `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/blob/${HEAD_SHA}/${encodeURI(file)}${f.line ? `#L${f.line}` : ''}`
  return github('POST', '/issues', {
    title: `[${severity.toUpperCase()}] ${oneSpace(f.title).slice(0, 120)}`,
    labels: Object.keys(labels),
    body: [
      hide({ pr: Number(PR_NUMBER), file, category, evidence, severity }),
      `Found by the AI reviewer in pull request #${PR_NUMBER}.`,
      link,
      details(f),
      '<sub>The AI can be wrong: check the evidence yourself.</sub>',
    ].join('\n\n'),
  })
}

// Gives each finding its issue: an old one if we know it, a new one if it is serious
async function linkIssues(findings) {
  const free = await findOurIssues()
  let created = 0
  for (const finding of findings) {
    const old = findIssue(finding, free)
    if (old) {
      free.splice(free.indexOf(old), 1) // one issue belongs to one finding
      // The first severity stays, so a label does not change on every push
      Object.assign(finding, { issue: old.number, issueState: old.state, severity: old.severity })
      console.log(`Known: #${old.number}`)
    } else if (needsIssue(finding) && created < MAX_NEW_ISSUES) {
      const issue = await createIssue(finding)
      created++
      Object.assign(finding, { issue: issue.number, issueState: 'open' })
      console.log(`Created: #${issue.number}`)
    }
  }
}

// One comment: the first run creates it, the next runs update it
async function writeComment(result) {
  const body = `${MARK}\n${toMarkdown(result)}\n\n<sub>Reviewed commit: ${HEAD_SHA.slice(0, 7)}</sub>`
  const comments = await githubList(`/issues/${PR_NUMBER}/comments`)
  // Only our bot's comment counts, so nobody can fool us by copying the mark
  const ours = comments.find((c) => c.user?.login === BOT && c.body?.startsWith(MARK))
  if (ours) await github('PATCH', `/issues/comments/${ours.id}`, { body })
  else if (result.status !== 'skipped') await github('POST', `/issues/${PR_NUMBER}/comments`, { body })
}

const result = JSON.parse(RESULT)
if (result.status === 'done') await linkIssues(result.findings)
await writeComment(result)
