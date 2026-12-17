/*! This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

import js from "@eslint/js"
import stylistic from "@stylistic/eslint-plugin"
import { defineConfig } from "eslint/config"
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript"
import checkFile from "eslint-plugin-check-file"
import { importX } from "eslint-plugin-import-x"
import pluginReact from "eslint-plugin-react"
import reactHooks from "eslint-plugin-react-hooks"
import globals from "globals"
import tseslint from "typescript-eslint"

export default defineConfig([
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  reactHooks.configs.flat.recommended,
  js.configs.recommended,
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  stylistic.configs.customize({
    indent: 2,
    quotes: "double",
    semi: false,
    jsx: true,
    arrowParens: true,
    braceStyle: "1tbs",
  }),
  {
    plugins: {
      "check-file": checkFile,
    },
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        projectService: true,
      },
    },
    settings: {
      "import-x/resolver-next": [createTypeScriptImportResolver()],
      "react": {
        version: "19.0",
      },
    },
    rules: {
      "check-file/filename-naming-convention": [
        "error",
        { "**/*.{ts,tsx}": "CAMEL_CASE" },
        { ignoreMiddleExtensions: true },
      ],
      "default-case-last": "error",
      "eqeqeq": ["error", "always"],
      "max-classes-per-file": ["error", 1],
      "max-depth": ["error", 4],
      "no-eval": "error",
      "no-inner-declarations": "error",
      "no-restricted-syntax": [
        "error",
        {
          selector: "TSAsExpression > TSAsExpression[typeAnnotation.type=\"TSUnknownKeyword\"]",
          message: "Do not use \"as unknown as T\" (double type assertion); it bypasses structural checks entirely.",
        },
      ],
      "no-shadow": "error",
      "no-unused-vars": "off",
      "require-await": "error",
      "unicode-bom": ["error", "never"],
      "@typescript-eslint/consistent-type-exports": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-unused-vars": ["error", {
        ignoreRestSiblings: true,
        argsIgnorePattern: "^_",
        caughtErrorsIgnorePattern: "^_",
        destructuredArrayIgnorePattern: "^_",
        varsIgnorePattern: "^_",
      }],
      "@typescript-eslint/switch-exhaustiveness-check": ["error", {
        allowDefaultCaseForExhaustiveSwitch: true,
        considerDefaultExhaustiveForUnions: true,
        requireDefaultForNonUnion: true,
      }],
      "no-redeclare": "off",
      "import-x/consistent-type-specifier-style": ["error", "prefer-top-level"],
      "import-x/default": "off",
      "import-x/extensions": ["error", "ignorePackages", { fix: true }],
      "import-x/no-cycle": "error",
      "import-x/no-named-as-default-member": "off",
      "import-x/first": "error",
      "import-x/newline-after-import": "error",
      "import-x/no-duplicates": "error",
      "import-x/order": [
        "error",
        {
          "groups": ["builtin", "external", "internal", ["parent", "sibling"], "index"],
          "newlines-between": "always",
          "distinctGroup": true,
          "alphabetize": { order: "asc", orderImportKind: "asc" },
        },
      ],
      "react/no-children-prop": "off",
      "react/no-unescaped-entities": "off",
      "react/react-in-jsx-scope": "off",
      "@stylistic/jsx-one-expression-per-line": "off",
      "@stylistic/operator-linebreak": [
        "error", "before", {
          overrides: { "=": "after", "+=": "after", "-=": "after", "*=": "after" },
        },
      ],
    },
  },
  {
    files: ["*.ts"],
    languageOptions: {
      globals: globals.node,
    },
  },
])
