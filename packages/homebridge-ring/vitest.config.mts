import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, 'lib/**'],
    // Specs don't use vi.mock, so sharing module state across files is safe
    // and avoids re-importing hap-nodejs for every file
    isolate: false,
    // Fork: the raspi5 Jenkins agent is slow; ui-login.spec restarts the UI
    // server and timed out at the 5 s default (build #38, 14 Dec 2026)
    testTimeout: 30000,
  },
})
