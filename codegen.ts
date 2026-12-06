import { config } from 'dotenv'
config()

import type { CodegenConfig } from '@graphql-codegen/cli'

const codegenConfig: CodegenConfig = {
  schema: {
    [`https://graphql.contentful.com/content/v1/spaces/${process.env.CONTENTFUL_SPACE_ID}/environments/${process.env.CONTENTFUL_ENVIRONMENT_ID}`]:
      {
        headers: {
          Authorization: `Bearer ${process.env.CONTENTFUL_ACCESS_TOKEN}`,
        },
      },
  },
  documents: 'src/app/_lib/graphql/**/*.graphql',
  generates: {
    'src/app/_types/generated/': {
      preset: 'client',
      config: {
        fragmentMasking: false,
        // Since client-preset v6, unmapped custom scalars are typed as `unknown`
        scalars: {
          DateTime: 'string',
          // Every JSON field we query is a rich-text body
          JSON: '@contentful/rich-text-types#Document',
        },
      },
    },
  },
}

export default codegenConfig
