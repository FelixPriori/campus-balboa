import nextConfig from 'eslint-config-next'
import prettierConfig from 'eslint-config-prettier'

const config = [
  // Output of `npm run codegen`
  { ignores: ['src/app/_types/generated/**'] },
  ...nextConfig,
  prettierConfig,
]

export default config
