import vue from "eslint-plugin-vue";
import tsParser from "@typescript-eslint/parser";
import boundaries from "eslint-plugin-boundaries";

export default [
  {
    ignores: ["dist/**", "node_modules/**"],
  },
  {
    plugins: { boundaries },
    settings: {
      "boundaries/elements": [
        { type: "shared", pattern: "src/shared/**" },
        { type: "entities", pattern: "src/entities/**" },
        { type: "features", pattern: "src/features/**" },
        { type: "widgets", pattern: "src/widgets/**" },
        { type: "pages", pattern: "src/pages/**" },
        { type: "app", pattern: "src/app/**" },
      ],
    },
    rules: {
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          policies: [
            { from: { element: { type: "app" } }, allow: { to: { element: { types: ["pages", "widgets", "features", "entities", "shared"] } } } },
            { from: { element: { type: "pages" } }, allow: { to: { element: { types: ["widgets", "features", "entities", "shared"] } } } },
            { from: { element: { type: "widgets" } }, allow: { to: { element: { types: ["features", "entities", "shared"] } } } },
            { from: { element: { type: "features" } }, allow: { to: { element: { types: ["entities", "shared"] } } } },
            { from: { element: { type: "entities" } }, allow: { to: { element: { types: ["shared"] } } } },
            { from: { element: { type: "shared" } }, allow: { to: { element: { types: ["shared"] } } } },
          ],
        },
      ],
    },
  },
  ...vue.configs["flat/recommended"],
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
    },
  },
  {
    files: ["**/*.vue"],
    languageOptions: {
      parserOptions: {
        parser: tsParser,
      },
    },
  },
  {
    rules: {
      "vue/multi-word-component-names": "off",
      "vue/no-mutating-props": "off",
      "vue/html-closing-bracket-newline": "off",
      "vue/html-indent": "off",
      "vue/html-self-closing": "off",
      "vue/max-attributes-per-line": "off",
      "vue/multiline-html-element-content-newline": "off",
      "vue/singleline-html-element-content-newline": "off",
    },
  },
];
