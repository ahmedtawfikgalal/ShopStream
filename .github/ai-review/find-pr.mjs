// A push tells us its pull request. A comment or a closed issue doesn't, so we find it here.
import { appendFileSync, readFileSync } from 'node:fs'
import { BOT, github, unhide } from './github.mjs'

const { GITHUB_EVENT_PATH, GITHUB_OUTPUT, GITHUB_REPOSITORY } = process.env
const event = JSON.parse(readFileSync(GITHUB_EVENT_PATH, 'utf8'))

async function findPullRequest() {
  if (event.pull_request) return event.pull_request
  const number = event.issue?.user?.login === BOT && unhide(event.issue.body)?.pr
  return Number.isInteger(number) ? github('GET', `/pulls/${number}`) : null
}

const pr = await findPullRequest()
if (pr?.state === 'open' && pr.head.repo?.full_name === GITHUB_REPOSITORY) {
  const output = { number: pr.number, base: pr.base.sha, head: pr.head.sha, before: event.before ?? '' }
  for (const [key, value] of Object.entries(output)) appendFileSync(GITHUB_OUTPUT, `${key}=${value}\n`)
  console.log(`Pull request #${pr.number}`)
} else {
  console.log('No open pull request to check')
}
