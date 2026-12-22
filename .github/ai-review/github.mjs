// Small helpers for the GitHub API. Used by review.mjs (reading) and publish.mjs (writing).
const { GITHUB_TOKEN, GITHUB_REPOSITORY, GITHUB_API_URL, PR_NUMBER } = process.env

export const BOT = 'github-actions[bot]'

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

function unhide(body) {
  const match = /^<!-- ai-review-data (.*) -->/.exec(body ?? '')
  try {
    return match && JSON.parse(match[1])
  } catch {
    return null
  }
}

// The issues that our bot created for this pull request, open and closed
export async function findOurIssues() {
  const issues = await githubList('/issues?labels=ai-review&state=all')
  return issues
    .filter((issue) => issue.user?.login === BOT)
    .map((issue) => ({ ...unhide(issue.body), number: issue.number, title: issue.title, state: issue.state }))
    .filter((issue) => issue.pr === Number(PR_NUMBER))
}
