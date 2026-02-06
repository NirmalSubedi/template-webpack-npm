import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["src/**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: globals.browser
    },
    rules: {
      "semi": "error",
      "no-eval": "error",
      "prefer-const": "error",
      "fun-style": "expression",
      "max-depth": ["error", 3], // 3 nested blocks
      "no-implied-eval": "error",
      "default-case-last": "error",
      "no-unassigned-vars": "error",
      "no-unreachable-loop": "error",
      "no-unused-expressions": "error",
      "no-useless-assignment": "error",
      "no-use-before-define": ["error"],
      "require-atomic-updates": "error", // Discourage race condition with assignments using await or yield
      "no-template-curly-in-string": "error",
      "no-unmodified-loop-condition": "error",
      "no-undef": ["error", { "typeof": true }],
      "max-lines-per-function": ["error", { "max": 60 }], // Max 60 lines for function
      "eqeqeq": ["error", "always", { "null": "ignore" }],
      "use-isnan": ["error", { "enforceForIndexOf": true }],
      "no-duplicate-imports": ["error", { includeExports: true }],
      "valid-typeof": ["error", { "requireStringLiterals": true }],
      "no-unsafe-negation": ["error", { "enforceForOrderingRelations": true }],
      "array-callback-return": ["error", { checkForEach: true, allowVoid: true }],
      "no-inner-declarations": ["error", "both", { blockScopedFunctions: "disallow" }],
      "arrow-body-style": ["error", "as-needed", { "requireReturnForObjectLiteral": true }],
      "dot-notation": ["error", { "allowKeywords": false, "allowPattern": "^[a-z]+(_[a-z]+)+$" }],
      "capitalized-comments": ["error", "always", { "ignorePattern": "falls through", "ignoreInlineComments": true, "ignoreConsecutiveComments": true }],
    },
  },
]);
