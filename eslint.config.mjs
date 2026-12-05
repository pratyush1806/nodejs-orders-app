import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["**/*.js"],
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