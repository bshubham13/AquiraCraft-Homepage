// Removes the previously built hashed assets from the repo root before a fresh build.
import { rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
rmSync(resolve(root, '..', 'assets'), { recursive: true, force: true })
