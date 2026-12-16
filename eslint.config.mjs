import js from "@eslint/js";
import globals from "globals";
import pluginSecurity from 'eslint-plugin-security';

export default [
  js.configs.recommended,
  pluginSecurity.configs.recommended,
  {
    files: ["server.js", "./src/**/*.js"],
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "warn",      
      "no-console": "off",
      "semi": ["error", "always"],
      "quotes": ["error", "single"],
    },
    languageOptions: {
      globals: {
        ...globals.node,
      },
    }
  }
];