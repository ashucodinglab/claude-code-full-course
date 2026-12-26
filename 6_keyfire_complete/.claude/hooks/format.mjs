// Runs after Claude edits or creates a file: Prettier formats this one file.
import { execFileSync } from 'node:child_process'
import { readFileSync, realpathSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, relative, sep } from 'node:path'

const { cwd, tool_input } = JSON.parse(readFileSync(0, 'utf8'))

try {
  // The project folder, or the worktree, that Claude is working in
  const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd, encoding: 'utf8' }).trim()
  const file = realpathSync(tool_input.file_path)

  // Leave files outside the project alone
  if (!relative(root, file).startsWith(`..${sep}`)) {
    // Found from the folder upwards, so a worktree without node_modules works too
    const prettier = createRequire(join(root, 'package.json')).resolve('prettier/package.json')
    const bin = join(dirname(prettier), 'bin', 'prettier.cjs')
    execFileSync(process.execPath, [bin, '--write', '--ignore-unknown', file], { cwd: root, stdio: 'pipe' })
  }
} catch (error) {
  console.error(`Prettier did not format ${tool_input.file_path}: ${error.stderr || error.message}`)
  process.exit(2) // Claude gets to read the message
}
