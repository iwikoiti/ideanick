import { defineConfig } from 'eslint/config';

import base from '../eslint.config.js';

export default defineConfig([
  ...base,

  {
    files: ['**/*.ts'],

    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
  },
]);