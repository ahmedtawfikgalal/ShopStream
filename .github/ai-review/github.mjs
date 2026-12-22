// Small helpers for the GitHub API. Used by review.mjs (reading) and publish.mjs (writing).
const { GITHUB_TOKEN, GITHUB_REPOSITORY, GITHUB_REPOSITORY_OWNER, GITHUB_API_URL, PR_NUMBER } = process.env

export const BOT = 'github-actions[bot]'
export const FIXED = 'ai-fixed'
export const DISMISSED = 'ai-dismissed'

export async function github(method, path, body) {
  const res = await fetch(`${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: body && JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`GitHub ${method} ${path}: HTTP ${res.status} ${await res.text()}`)
  return res.json()
}

export async function githubList(path) {
  const all = []
  for (let page = 1; ; page++) {
    const items = await github('GET', `${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`)
    all.push(...items)
    if (items.length < 100) return all
  }
}

// Each issue carries hidden data, so we can recognise it on the next run
export const hide = (data) =>
  `<!-- ai-review-data ${JSON.stringify(data).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e')} -->`

export function unhide(body) {
  const match = /^<!-- ai-review-data (.*) -->/.exec(body ?? '')
  try {
    return match && JSON.parse(match[1])
  } catch {
    return null
  }
}

// The issues that our bot created for this pull request, open and closed.
// outcome: 'ai-fixed', 'ai-dismissed' or null. Without an outcome, the AI still has to check it.
export async function findOurIssues() {
  const all = await githubList('/issues?labels=ai-review&state=all')
  const ours = all
    .filter((issue) => issue.user?.login === BOT)
    .map((issue) => {
      const labels = issue.labels.map((label) => label.name)
      return {
        ...unhide(issue.body),
        number: issue.number,
        title: issue.title,
        state: issue.state,
        outcome: [DISMISSED, FIXED].find((name) => labels.includes(name)) ?? null,
        commit: /\/blob\/([0-9a-f]{40})\//.exec(issue.body)?.[1], // the commit where it was found
        talk: [],
      }
    })
    .filter((issue) => issue.pr === Number(PR_NUMBER))
  for (const issue of ours) if (!issue.outcome) issue.talk = await readTalk(issue.number)
  return ours
}

// Only the owner and our bot count. Comments of strangers never reach the AI
async function readTalk(number) {
  const comments = await githubList(`/issues/${number}/comments`)
  return comments
    .filter((c) => [BOT, GITHUB_REPOSITORY_OWNER].includes(c.user?.login))
    .map((c) => ({ by: c.user.login === BOT ? 'reviewer' : 'owner', text: c.body ?? '' }))
}
