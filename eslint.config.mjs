// eslint.config.mjs
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import pluginReact from 'eslint-plugin-react';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  // 1) Frontend / browser files (React)
  {
    files: ['frontend/**/*.{js,jsx,ts,tsx}', 'src/**/*.{jsx,tsx}'], // adjust if your frontend path differs
    plugins: { js },
    extends: ['plugin:react/recommended', 'js/recommended'],
    languageOptions: {
      globals: globals.browser, // browser globals like window, document
      ecmaVersion: 2021,
      sourceType: 'module',
    },
    rules: {
      // frontend-specific rules (optional)
    },
    settings: {
      react: { version: 'detect' },
    },
  },

  // 2) Backend / Node files
  {
    files: ['backend/**/*.{js,mjs,cjs}', 'server.js', 'src/**/*.js'], // include your backend locations
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      globals: {
        ...globals.node,      // Node globals including 'process'
        ...globals.commonjs,  // if needed
      },
    },
    rules: {
      // backend-specific rules
    },
  },

  // 3) TypeScript recommended (if you use TS)
  tseslint.configs.recommended,

  // 4) React plugin default for other react files if any
  pluginReact.configs.flat.recommended,
]);
