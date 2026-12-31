import { FlatCompat } from "@eslint/eslintrc";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({ baseDirectory: __dirname });

const config = [
  {
    // Third-party Three.js distribution shipped with the offline game.
    ignores: [
      "content/indonesia/creative/63/files/pulau/three.min.js",
      ".next/**",
      "node_modules/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // Classic script shared with dunia.js.
    files: ["content/indonesia/creative/63/files/pulau/kendali.js"],
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { varsIgnorePattern: "^(solid|simulasi|pasang)$" },
      ],
    },
  },
  {
    rules: {
      "@next/next/no-img-element": "off",
      "@next/next/no-assign-module-variable": "off",
    },
  },
];

export default config;
