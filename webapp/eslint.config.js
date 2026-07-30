import { defineConfig } from 'eslint/config';

import base from '../eslint.config.js';

export default defineConfig([
  ...base,

  {
    files: ['**/*.{ts,tsx}'],

    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
  },
]);