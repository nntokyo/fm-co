import test from 'node:test'
import assert from 'node:assert/strict'
import { runProcess } from '../src/process.js'

test('an argument that cannot be passed gives a failed result, not an exception', async () => {
  const result = await runProcess(process.execPath, ['--version', 'a\0b'])
  assert.equal(result.code, 1)
  assert.ok(result.spawnError)
  assert.equal(result.stderr, result.spawnError.message)
})
