import tseslint from "typescript-eslint";
import security from "eslint-plugin-security";
import unicorn from "eslint-plugin-unicorn";

export default tseslint.config(
  { ignores: ["dist/", "node_modules/", "coverage/"] },
  ...tseslint.configs.recommended,
  unicorn.configs.recommended,
  {
    plugins: {
      security,
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "no-constant-condition": ["error", { checkLoops: "allExceptWhileTrue" }],
      "security/detect-object-injection": "error",
      "security/detect-non-literal-fs-filename": "error",
      "security/detect-non-literal-regexp": "error",
      "security/detect-unsafe-regex": "error",
      "security/detect-buffer-noassert": "error",
      "security/detect-child-process": "error",
      "security/detect-disable-mustache-escape": "error",
      "security/detect-eval-with-expression": "error",
      "security/detect-no-csrf-before-method-override": "error",
      "security/detect-non-literal-require": "error",
      "security/detect-pseudoRandomBytes": "error",
      "security/detect-bidi-characters": "error",
      "@typescript-eslint/no-restricted-imports": ["error", { patterns: ["../*", "./*"] }],
      "unicorn/filename-case": "off",
      "unicorn/no-null": "off",
      "unicorn/no-top-level-assignment-in-function": "off",
      "unicorn/numeric-separators-style": "off",
      "unicorn/name-replacements": "off",
      "unicorn/consistent-boolean-name": "off",
      complexity: ["error", 15],
      "max-depth": ["error", 4],
      "max-lines": ["error", 220],
      "max-lines-per-function": ["error", 50],
    },
  },
);
