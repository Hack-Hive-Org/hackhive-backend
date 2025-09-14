// eslint.config.mts
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import prettier from "eslint-plugin-prettier";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    languageOptions: {
      globals: globals.node, // 👈 Node.js globals (Express backend)
    },
    plugins : {prettier},
    rules :{
      "prettier/prettier" : "error"
    }
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
]);
