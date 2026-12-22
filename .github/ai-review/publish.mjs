// Creates, answers, closes and reopens the issues, and writes the summary comment.
// There is no AI here and no AI key.
import { details, issuesMarkdown, oneSpace, runMarkdown, safe } from './format.mjs'
import { BOT, DISMISSED, FIXED, findOurIssues, github, githubList, hide } from './github.mjs'

const MARK = '<!-- ai-review-summary -->'
const MAX_NEW_ISSUES = 10 // a safety limit for one run
const BLOCKING = ['critical', 'high']
const COLORS = { critical: 'b60205', high: 'd93f0b', medium: 'fbca04' }

const { GITHUB_REPOSITORY, GITHUB_SERVER_URL, PR_NUMBER, HEAD_SHA, RESULT } = process.env
const commit = HEAD_SHA.slice(0, 7)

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
  const title = `[${severity.toUpperCase()}] ${oneSpace(f.title).slice(0, 120)}`
  const issue = await github('POST', '/issues', {
    title,
    labels: Object.keys(labels),
    body: [
      hide({ pr: Number(PR_NUMBER), file, category, evidence, severity }),
      `Found by the AI reviewer in pull request #${PR_NUMBER}.`,
      link,
      details(f),
      '**Next step:** push a fix, or comment why it is not an issue. `/dismiss` and a reason closes it without the AI.',
      '<sub>The AI can be wrong: check the evidence yourself.</sub>',
    ].join('\n\n'),
  })
  console.log(`#${issue.number} created`)
  return { number: issue.number, title, severity, state: 'open', outcome: null }
}

const say = (issue, text) => github('POST', `/issues/${issue.number}/comments`, { body: text })

async function close(issue, outcome, text) {
  await say(issue, text)
  await ensureLabel(outcome, outcome === FIXED ? '0e8a16' : 'cccccc')
  await github('POST', `/issues/${issue.number}/labels`, { labels: [outcome] })
  const state_reason = outcome === FIXED ? 'completed' : 'not_planned'
  await github('PATCH', `/issues/${issue.number}`, { state: 'closed', state_reason })
  Object.assign(issue, { state: 'closed', outcome })
  console.log(`#${issue.number} closed: ${outcome}`)
}

async function reopen(issue, text) {
  if (issue.outcome) await github('DELETE', `/issues/${issue.number}/labels/${issue.outcome}`)
  await github('PATCH', `/issues/${issue.number}`, { state: 'open' })
  await say(issue, text)
  Object.assign(issue, { state: 'open', outcome: null })
  console.log(`#${issue.number} reopened`)
}

// The owner has the final word. This works even when the AI is down
async function handleDismiss(issues) {
  for (const issue of issues) {
    if (issue.outcome || !issue.talk.some((c) => c.by === 'owner' && /^\s*\/dismiss\b/.test(c.text))) continue
    await close(issue, DISMISSED, 'Dismissed by the owner. I will not report it again in this pull request.')
  }
}

async function handleFindings(findings, issues) {
  const free = [...issues]
  const others = [] // findings without an issue: they go in the comment
  let created = 0
  for (const finding of findings) {
    const issue = findIssue(finding, free)
    if (issue) {
      free.splice(free.indexOf(issue), 1) // one issue belongs to one finding
      issue.seen = finding
    } else if (needsIssue(finding) && created < MAX_NEW_ISSUES) {
      issues.push(await createIssue(finding))
      created++
    } else {
      others.push(finding)
    }
  }
  return others
}

async function handleVerdicts(verdicts, issues) {
  for (const issue of issues) {
    if (issue.outcome === DISMISSED || !issue.talk) continue // dismissed, or created just now
    const { seen } = issue

    if (issue.outcome === FIXED) {
      if (seen?.confidence === 'high') await reopen(issue, `This problem is back in ${commit}.\n\n${safe(seen.problem)}`)
      continue
    }

    const verdict = verdicts.find((v) => v.issue === issue.number)
    // If the AI also reports the problem as a finding, it is not solved
    if (!seen && verdict?.status === 'fixed') {
      await close(issue, FIXED, `**Fixed** in ${commit}. ${safe(verdict.reason)}`)
    } else if (!seen && verdict?.status === 'not_an_issue') {
      await close(issue, DISMISSED, `**You are right, this is not an issue.** ${safe(verdict.reason)}`)
    } else if (seen || verdict) {
      const title = !seen && verdict.status === 'unconfirmed' ? 'I could not confirm that this is solved' : 'Still there'
      // A "fixed" reason makes no sense next to a finding that says the opposite
      const reason = seen && verdict?.status !== 'still_there' ? seen.problem : verdict.reason
      const text = `**${title}** in ${commit}. ${safe(reason)}\n\nPush a fix, comment again, or write \`/dismiss\` and a reason if you are sure.`
      const ownerWaits = issue.talk.at(-1)?.by === 'owner'
      if (issue.state === 'closed') await reopen(issue, text)
      else if (ownerWaits || verdict?.attempted) await say(issue, text)
      // Otherwise nothing new happened, so we stay quiet
    }
  }
}

// The gate. An issue stops blocking only when it is fixed or dismissed, not just closed by hand.
// If the AI did not run, only the issues we already know can block
const findBlockers = (issues) => issues.filter((i) => BLOCKING.includes(i.severity) && !i.outcome)

async function setGate(blockers, result) {
  const numbers = blockers.map((i) => `#${i.number}`).join(', ')
  let description = 'No open critical or high issues'
  if (result.status === 'failed') description += ' (the AI did not run)'
  if (blockers.length) description = `Fix or dismiss first: ${numbers}`.slice(0, 140)
  const state = blockers.length ? 'failure' : 'success'
  await github('POST', `/statuses/${HEAD_SHA}`, { context: 'AI gate', state, description })
  console.log(`AI gate: ${state}. ${description}`)
}

// One comment: the first run creates it, the next runs update it
async function writeComment(issues, blockers, result) {
  const order = Object.keys(COLORS)
  const rows = issues
    .map((i) => ({ ...i, title: i.title.replace(/^\[\w+\] /, ''), status: i.outcome?.replace('ai-', '') ?? (i.state === 'open' ? 'open' : 'closed, not checked yet') }))
    .sort((a, b) => order.indexOf(a.severity) - order.indexOf(b.severity) || a.number - b.number)
  const body = [MARK, issuesMarkdown(rows, blockers), runMarkdown(result), `<sub>Reviewed commit: ${commit}</sub>`].join('\n\n')

  const comments = await githubList(`/issues/${PR_NUMBER}/comments`)
  // Only our bot's comment counts, so nobody can fool us by copying the mark
  const ours = comments.find((c) => c.user?.login === BOT && c.body?.startsWith(MARK))
  if (ours) await github('PATCH', `/issues/comments/${ours.id}`, { body })
  else if (result.status !== 'skipped') await github('POST', `/issues/${PR_NUMBER}/comments`, { body })
}

const result = JSON.parse(RESULT)
const issues = await findOurIssues()
await handleDismiss(issues)
if (result.status === 'done') {
  result.findings = await handleFindings(result.findings, issues)
  await handleVerdicts(result.verdicts, issues)
}
const blockers = findBlockers(issues)
await writeComment(issues, blockers, result)
await setGate(blockers, result)
