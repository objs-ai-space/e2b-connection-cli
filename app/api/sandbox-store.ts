import { Sandbox as CodeInterpreterSandbox } from '@e2b/code-interpreter'
import { Sandbox as BaseSandbox } from 'e2b'

// Store sandbox instances in memory (in production, use a proper store like Redis)
// Can store either BaseSandbox or CodeInterpreterSandbox
const sandboxStore = new Map<string, BaseSandbox | CodeInterpreterSandbox>()

export function storeSandbox(sandboxId: string, sandbox: BaseSandbox | CodeInterpreterSandbox) {
  sandboxStore.set(sandboxId, sandbox)
}

export function getSandbox(sandboxId: string): BaseSandbox | CodeInterpreterSandbox | undefined {
  return sandboxStore.get(sandboxId)
}

export function removeSandbox(sandboxId: string) {
  sandboxStore.delete(sandboxId)
}

