// Writes the review on the pull request. There is no AI here and no AI key.
// It keeps one comment: the first run creates it, the next runs update it.
import { toMarkdown } from './format.mjs'

const MARK = '<!-- ai-review-summary -->'
const { GITHUB_TOKEN, GITHUB_REPOSITORY, GITHUB_API_URL, PR_NUMBER, HEAD_SHA, RESULT } = process.env

async function github(method, path, body) {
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

// Only our bot's comment counts, so nobody can fool us by copying the mark
async function findOurComment() {
  for (let page = 1; ; page++) {
    const comments = await github('GET', `/issues/${PR_NUMBER}/comments?per_page=100&page=${page}`)
    const ours = comments.find(
      (c) => c.user?.login === 'github-actions[bot]' && c.body?.startsWith(MARK),
    )
    if (ours) return ours
    if (comments.length < 100) return null
  }
}

const result = JSON.parse(RESULT)
const body = `${MARK}\n${toMarkdown(result)}\n\n<sub>Reviewed commit: ${HEAD_SHA.slice(0, 7)}</sub>`
const comment = await findOurComment()

if (comment) {
  await github('PATCH', `/issues/comments/${comment.id}`, { body })
  console.log('Comment updated')
} else if (result.status === 'skipped') {
  console.log('Nothing to review, so no comment')
} else {
  await github('POST', `/issues/${PR_NUMBER}/comments`, { body })
  console.log('Comment created')
}
