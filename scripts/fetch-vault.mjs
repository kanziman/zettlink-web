#!/usr/bin/env node
import { execSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const VAULT_REPO_URL = process.env.VAULT_REPO_URL
if (!VAULT_REPO_URL) {
  console.error('Error: VAULT_REPO_URL environment variable is required')
  console.error('  Set in .env.local for dev, or Vercel env for production')
  process.exit(1)
}

const CONTENT_DIR = resolve(process.cwd(), 'content')

if (existsSync(CONTENT_DIR)) {
  rmSync(CONTENT_DIR, { recursive: true, force: true })
}

console.log(`Cloning vault: ${VAULT_REPO_URL}`)
execSync(`git clone --depth 1 "${VAULT_REPO_URL}" content`, { stdio: 'inherit' })

const expectedDirs = ['YouTube', 'LinkedIn', 'Other', 'Zettlink']
const found = expectedDirs.filter((d) => existsSync(resolve(CONTENT_DIR, d)))
if (found.length === 0) {
  console.error('Error: No note directories found in cloned vault')
  process.exit(1)
}
console.log(`Vault ready: ${found.join(', ')}`)
