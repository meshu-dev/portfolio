// @ts-check
import eslintConfigPrettier from 'eslint-config-prettier/flat'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    ignores: ['coverage/**', '.nuxt-e2e/**', '.output-e2e/**', 'playwright-report/**', 'test-results/**']
  },
  // Must come last: turns off the ESLint rules that would clash with Prettier's formatting.
  eslintConfigPrettier
)
