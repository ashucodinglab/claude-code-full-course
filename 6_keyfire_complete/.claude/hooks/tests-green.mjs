// Runs when Claude wants to stop: red tests send it back, at most 3 times.
import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const TRIES = 3

const { cwd, session_id } = JSON.parse(readFileSync(0, 'utf8'))
const git = (args, folder) => execFileSync('git', args, { cwd: folder, encoding: 'utf8' })
// The project folder, or the worktree, that Claude is working in
const root = git(['rev-parse', '--show-toplevel'], cwd).trim()

// One small file per chat, outside the project: the counter and the code that was last green
const folder = join(tmpdir(), 'keyfire-stop-tests')
const stateFile = join(folder, `${session_id}.json`)
let state = { failures: 0, green: null }
try {
  state = JSON.parse(readFileSync(stateFile, 'utf8'))
} catch {
  // first time in this chat
}
const save = (next) => {
  mkdirSync(folder, { recursive: true })
  writeFileSync(stateFile, JSON.stringify(next))
}

// A fingerprint of all files git does not ignore, apart from Markdown
function fingerprint() {
  const hash = createHash('sha256').update(root)
  const files = git(['ls-files', '-z', '--cached', '--others', '--exclude-standard'], root).split('\0')
  for (const file of files.filter((name) => name && !name.endsWith('.md')).sort()) {
    hash.update(`\0${file}\0`)
    try {
      hash.update(readFileSync(join(root, file)))
    } catch {
      hash.update('deleted')
    }
  }
  return hash.digest('hex')
}

const code = fingerprint()
if (state.green === code) process.exit(0) // green before, and nothing has changed

const run = spawnSync('npm test 2>&1', {
  cwd: root,
  shell: true,
  encoding: 'utf8',
  timeout: 120_000,
  env: { ...process.env, NO_COLOR: '1' },
})

if (run.status === 0) {
  save({ failures: 0, green: code })
  process.exit(0)
}

const failures = state.failures + 1
save({ failures, green: null })

if (failures > TRIES) {
  console.log(JSON.stringify({ systemMessage: `The tests are still red. Claude was sent back ${TRIES} times and may now stop.` }))
  process.exit(0)
}

const lines = (run.stdout || String(run.error)).trimEnd().split('\n').slice(-30)
console.error(`npm test is red (try ${failures} of ${TRIES}). Fix it before you stop.\n\n${lines.join('\n')}`)
if (failures === TRIES) {
  console.error('\nThis is the last time you are sent back. Tell the user what is wrong and what you have tried.')
}
process.exit(2)
