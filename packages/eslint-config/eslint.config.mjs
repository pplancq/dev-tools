import { defineConfig } from "@pplancq/eslint-config";

export default defineConfig({
  rulesNaming: "modern",
  enablePrettier: "disableStyleOnly",
  enableVitest: true,
  enablePackageJson: true,
  extendConfig: [
    {
      files: ["**/package.json"],
      // Preserve the published entry points and file list while evaluating the remaining rules.
      rules: {
        "package-json/no-redundant-files": "off",
        "package-json/require-exports": "off",
        "package-json/require-sideEffects": "off",
        "package-json/sort-collections": "off",
      },
    },
    {
      ignores: ["tests/fixtures/"],
    },
    {
      files: ["**/*.config.{js,cjs,mjs,ts,cts,mts}"],
      rules: {
        "import-x/no-default-export": "off",
        "import-x/no-extraneous-dependencies": "off",
      },
    },
  ],
});
