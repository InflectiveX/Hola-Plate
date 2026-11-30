// ESLint flat config for Hola-Plate. Ported from the Tallie-PMO .eslintrc.js and adapted from
// Next.js to Vite + React (web) and NestJS (api). See ENGINEERING_RULES.md for the rules in prose.
//
// Globs are written by folder name (`**/components/**`, `**/lib/http/**`) so they match both the
// current single-app layout (src/app/...) and the target monorepo (apps/web/src, apps/api/src).
//
// Flat config replaces a rule's whole options when a later block matches the same file, so the
// layered `no-restricted-imports` / `no-restricted-syntax` options are composed with the helpers
// below instead of being written out in each block.

import js from '@eslint/js'
import prettierRecommended from 'eslint-plugin-prettier/recommended'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import globals from 'globals'
import tseslint from 'typescript-eslint'

const API = 'apps/api/**'
const SHARED = 'packages/shared/**'
const TESTS = ['**/*.test.{ts,tsx}', '**/*.spec.{ts,tsx}', '**/*.e2e-spec.ts', '**/e2e/**', '**/test/**']

// ── Import restrictions ───────────────────────────────────────────────────────

const RELATIVE_IMPORT = {
  group: ['./*', '../*', '.', '..'],
  message: 'Use absolute imports (@/... or @hola/shared) instead of relative paths.'
}

/** Builds `no-restricted-imports` options from the base ban list plus layer-specific bans. */
function restrictImports({ paths = [], patterns = [] } = {}) {
  return ['error', { paths, patterns: [RELATIVE_IMPORT, ...patterns] }]
}

const WEB_PATHS = [
  {
    name: 'axios',
    message: 'Do not call HTTP directly. Use a fetcher in lib/http/client (it goes through apiClient).'
  },
  {
    name: 'socket.io-client',
    message: 'Use the single socket instance from lib/http/socket through a hook.'
  }
]

const WEB_PATTERNS = [
  {
    group: ['**/apps/api/**', '@hola/api', '@hola/api/*'],
    message: 'The web app must not import API code. Shared shapes belong in @hola/shared.'
  }
]

const NOT_ROUTE_CODE = {
  group: ['**/pages/*', '**/pages', '**/layouts/*', '**/app/router', '**/app/router.tsx'],
  message: 'Shared UI must not import pages, layouts or the router. Move shared code to components or lib.'
}
const NOT_ORGANISMS = {
  group: ['**/organisms/*', '**/organisms'],
  message: 'Atomic direction: atoms and molecules must not import organisms.'
}
const NOT_MOLECULES = {
  group: ['**/molecules/*', '**/molecules'],
  message: 'Atomic direction: atoms must not import molecules.'
}

const PRISMA_SERVICE = {
  group: ['**/database/prisma.service', '**/database/prisma.service.ts'],
  message: 'Only repositories (and src/database) may use PrismaService (controller → service → repository).'
}
const NOT_REPOSITORIES = {
  group: ['**/*.repository', '**/*.repository.ts'],
  message: 'Controllers and gateways call services, never repositories (controller → service → repository).'
}
const NOT_APPS = {
  group: ['**/apps/**', '@/*'],
  message: '@hola/shared must not depend on the apps.'
}

const HTTP_EXCEPTIONS_IN_SERVICES = {
  name: '@nestjs/common',
  importNames: [
    'HttpException',
    'BadRequestException',
    'UnauthorizedException',
    'ForbiddenException',
    'NotFoundException',
    'ConflictException',
    'UnprocessableEntityException',
    'InternalServerErrorException'
  ],
  message: 'Services throw domain errors from common/errors; the exception filter maps them to HTTP.'
}

// ── Syntax restrictions ───────────────────────────────────────────────────────

// Max 3 if / else if branches: a 4th conditional branch must become a switch or lookup map.
const MAX_THREE_BRANCHES = {
  selector:
    "IfStatement[alternate.type='IfStatement'][alternate.alternate.type='IfStatement'][alternate.alternate.alternate.type='IfStatement']",
  message: 'More than 3 if / else if branches. Use a switch or a Record<Key, Value> lookup map.'
}

const NO_IMPORT_META_ENV = {
  selector: "MemberExpression[object.type='MetaProperty'][property.name='env']",
  message: 'Read settings from @/lib/config/env (validated), not import.meta.env.'
}
const ONLY_PROPS_INTERFACES = {
  selector: 'TSInterfaceDeclaration[id.name!=/Props$/]',
  message:
    'Move this interface to the feature types file (only a component Props interface may live in a .tsx file).'
}

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/build/**',
      '**/coverage/**',
      '**/.vite/**',
      '**/prisma/migrations/**',
      '**/*.d.ts',
      'public/**'
    ]
  },

  // ── Base: every file ────────────────────────────────────────────────────────
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{js,mjs,cjs,ts,tsx}'],
    plugins: { 'simple-import-sort': simpleImportSort },
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      // Files over 500 lines (blank lines and comments not counted) must be split by
      // responsibility. Tests and vendored shadcn components are exempt (see below).
      'max-lines': ['error', { max: 500, skipBlankLines: true, skipComments: true }],
      'no-restricted-syntax': ['error', MAX_THREE_BRANCHES],
      // Empty catch blocks hide failures. Handle, log, or comment exactly why ignoring is safe
      // (a commented block counts as non-empty).
      'no-empty': ['error', { allowEmptyCatch: false }],
      // Output goes through the logger (web: lib/logger.ts, api: Nest Logger).
      'no-console': 'error',
      // Settings come from the Zod-validated env module, never process.env directly.
      'no-restricted-properties': [
        'error',
        {
          object: 'process',
          property: 'env',
          message: 'Read settings from the validated env module (lib/config/env or src/config/env).'
        }
      ],
      // The ORM stays inside repositories and src/database. Separate rule from
      // no-restricted-imports so layer overrides below cannot silently drop it.
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@prisma/client',
              message: "Only repositories and src/database may import '@prisma/client'."
            }
          ]
        }
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }
      ],
      'no-restricted-imports': restrictImports(),
      'simple-import-sort/exports': 'error',
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            // React and routing first, then packages and Node built-ins.
            ['^react$', '^react-dom', '^react-router', '^@nestjs/', String.raw`^@?\w`, '^node:'],
            // Shared workspace package.
            ['^@hola/'],
            // App aliases.
            ['^@/'],
            // Side-effect imports.
            [String.raw`^\u0000`],
            // Relative (only where allowed, e.g. vendored code).
            [String.raw`^\.\.(?!/?$)`, String.raw`^\.\./?$`],
            [String.raw`^\./(?=.*/)(?!/?$)`, String.raw`^\.(?!/?$)`, String.raw`^\./?$`],
            // Styles last.
            [String.raw`^.+\.s?css$`]
          ]
        }
      ]
    }
  },

  // ── Web: React, hooks, accessibility ────────────────────────────────────────
  {
    files: ['**/*.{ts,tsx}'],
    ignores: [API, SHARED],
    plugins: {
      'react': react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y
    },
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    settings: { react: { version: 'detect' } },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...jsxA11y.configs.recommended.rules,
      'react/prop-types': 'off',
      // Never use the array index as a key.
      'react/no-array-index-key': 'error',
      // No {...props} spreading onto native elements.
      'react/jsx-props-no-spreading': ['error', { html: 'enforce', custom: 'ignore', explicitSpread: 'ignore' }],
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      // aria-role cannot tell a component prop named `role` (e.g. staff role) from the DOM
      // attribute; every report of it is a false positive here.
      'jsx-a11y/aria-role': 'off',
      // Search inputs in comboboxes/dialogs focus on open, which is the expected behaviour.
      'jsx-a11y/no-autofocus': 'off',
      // Only lib/http/apiClient.ts may call fetch.
      'no-restricted-globals': [
        'error',
        {
          name: 'fetch',
          message: 'Do not call fetch directly. Use a fetcher in lib/http/client (it goes through apiClient).'
        }
      ],
      'no-restricted-syntax': ['error', MAX_THREE_BRANCHES, NO_IMPORT_META_ENV],
      'no-restricted-imports': restrictImports({ paths: WEB_PATHS, patterns: WEB_PATTERNS })
    }
  },

  // Component and page files hold components; only a component's own Props interface may live there.
  {
    files: ['**/components/**/*.tsx', '**/pages/**/*.tsx', '**/layouts/**/*.tsx', '**/app/**/*.tsx'],
    ignores: [API, SHARED],
    rules: {
      'no-restricted-syntax': ['error', MAX_THREE_BRANCHES, NO_IMPORT_META_ENV, ONLY_PROPS_INTERFACES]
    }
  },

  // Layering: shared UI must not depend on routes.
  {
    files: ['**/components/**/*.{ts,tsx}', '**/lib/**/*.{ts,tsx}', '**/hooks/**/*.{ts,tsx}'],
    ignores: [API, SHARED],
    rules: {
      'no-restricted-imports': restrictImports({
        paths: WEB_PATHS,
        patterns: [...WEB_PATTERNS, NOT_ROUTE_CODE]
      })
    }
  },
  // Atomic direction: molecules import only atoms.
  {
    files: ['**/molecules/**/*.{ts,tsx}'],
    ignores: [API, SHARED],
    rules: {
      'no-restricted-imports': restrictImports({
        paths: WEB_PATHS,
        patterns: [...WEB_PATTERNS, NOT_ROUTE_CODE, NOT_ORGANISMS]
      })
    }
  },
  // Atomic direction: atoms import nothing above them.
  {
    files: ['**/atoms/**/*.{ts,tsx}'],
    ignores: [API, SHARED],
    rules: {
      'no-restricted-imports': restrictImports({
        paths: WEB_PATHS,
        patterns: [...WEB_PATTERNS, NOT_ROUTE_CODE, NOT_ORGANISMS, NOT_MOLECULES]
      })
    }
  },

  // The HTTP layer is the one place allowed to call fetch / open the socket.
  {
    files: ['**/lib/http/apiClient.ts'],
    rules: { 'no-restricted-globals': 'off' }
  },
  {
    files: ['**/lib/http/socket.ts'],
    rules: { 'no-restricted-imports': restrictImports({ patterns: WEB_PATTERNS }) }
  },
  // The config module is where env is read and validated; nothing else may.
  {
    files: ['**/lib/config/**/*.ts', '**/src/config/**/*.ts'],
    rules: { 'no-restricted-properties': 'off', 'no-restricted-syntax': ['error', MAX_THREE_BRANCHES] }
  },
  // The logger is the one place allowed to call console.*.
  {
    files: ['**/lib/logger.ts'],
    rules: { 'no-console': 'off' }
  },
  // Vendored shadcn primitives: kept stock so they stay easy to upgrade.
  {
    files: ['**/components/ui/**/*.{ts,tsx}'],
    rules: {
      'max-lines': 'off',
      'no-restricted-imports': 'off',
      'react/jsx-props-no-spreading': 'off',
      'no-restricted-syntax': ['error', MAX_THREE_BRANCHES]
    }
  },

  // ── API: NestJS layering ────────────────────────────────────────────────────
  {
    files: [`${API}/*.ts`, `${API}/**/*.ts`],
    rules: {
      // Decorator-heavy Nest classes may have empty constructors used only for injection.
      '@typescript-eslint/no-extraneous-class': 'off',
      'no-restricted-imports': restrictImports({ patterns: [PRISMA_SERVICE] })
    }
  },
  // Controllers and gateways: thin edge, call services only.
  {
    files: ['apps/api/**/*.controller.ts', 'apps/api/**/*.gateway.ts'],
    rules: {
      'no-restricted-imports': restrictImports({ patterns: [PRISMA_SERVICE, NOT_REPOSITORIES] })
    }
  },
  // Services: business logic, no Prisma, no HTTP exceptions.
  {
    files: ['apps/api/**/*.service.ts'],
    ignores: ['apps/api/**/database/**'],
    rules: {
      'no-restricted-imports': restrictImports({
        paths: [HTTP_EXCEPTIONS_IN_SERVICES],
        patterns: [PRISMA_SERVICE]
      })
    }
  },
  // Repositories and the database module are where Prisma is used.
  {
    files: ['apps/api/**/*.repository.ts', 'apps/api/**/database/**/*.ts', 'apps/api/prisma/**/*.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': 'off',
      'no-restricted-imports': restrictImports()
    }
  },

  // ── Shared package: depends on nothing in the apps ──────────────────────────
  {
    files: [`${SHARED}/*.ts`, `${SHARED}/**/*.ts`],
    rules: { 'no-restricted-imports': restrictImports({ patterns: [NOT_APPS] }) }
  },

  // ── Tests ───────────────────────────────────────────────────────────────────
  {
    files: TESTS,
    rules: {
      // Table-driven tests and fixtures are long on purpose.
      'max-lines': 'off',
      // Tests spy on console output.
      'no-console': 'off',
      // Tests set and restore env vars and stub fetch.
      'no-restricted-properties': 'off',
      'no-restricted-globals': 'off',
      'no-restricted-syntax': ['error', MAX_THREE_BRANCHES]
    }
  },

  // ── Config files at the root (vite, eslint, postcss) ────────────────────────
  {
    files: ['*.config.{js,mjs,cjs,ts}'],
    rules: { 'no-restricted-imports': 'off', 'no-restricted-properties': 'off' }
  },

  // Prettier last so formatting rules win; reports formatting as lint errors.
  prettierRecommended,
  {
    rules: { 'prettier/prettier': ['error', { endOfLine: 'auto' }] }
  }
)
