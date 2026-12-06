/** ESLint flat config for the theme's vanilla JavaScript. */
export default [
  {
    ignores: [
      "node_modules/**",
      "public/**",
      "exampleSite/public/**",
      "resources/**",
      "assets/fonts/**",
      "static/fonts/**",
    ],
  },
  {
    files: ["assets/js/**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: {
        window: "readonly",
        document: "readonly",
        localStorage: "readonly",
        matchMedia: "readonly",
      },
    },
    rules: {
      "no-unused-vars": "error",
      "no-undef": "error",
      eqeqeq: "error",
      curly: "error",
    },
  },
];
