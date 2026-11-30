import packageJson from "eslint-plugin-package-json";
import * as jsoncParser from "jsonc-eslint-parser";

export const packageJsonRules = () => ({
  files: ["**/package.json"],
  languageOptions: { parser: jsoncParser, parserOptions: { jsonSyntax: "JSON" } },
  plugins: { "package-json": packageJson },
  rules: {
    // Enforce that names for bin properties are in kebab case.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/bin-name-casing.md
    "package-json/bin-name-casing": "off",

    // Enforce consistent format for the exports field (implicit or explicit subpaths).
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/exports-subpaths-style.md
    "package-json/exports-subpaths-style": "off",

    // Reports on unnecessary empty arrays and objects.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/no-empty-fields.md
    "package-json/no-empty-fields": "error",

    // Prevents adding unnecessary / redundant files.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/no-redundant-files.md
    "package-json/no-redundant-files": "error",

    // Warns when publishConfig.access is used in unscoped packages.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/no-redundant-publishConfig.md
    "package-json/no-redundant-publishConfig": "error",

    // Package properties should be declared in standard order
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/order-properties.md
    "package-json/order-properties": "off",

    // Ensures that proper attribution is included, requiring that either `author` or `contributors` is defined, and that if `contributors` is present, it should include at least one contributor.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-attribution.md
    "package-json/require-attribution": "error",

    // Requires the `author` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-author.md
    "package-json/require-author": "off",

    // Requires the `bin` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-bin.md
    "package-json/require-bin": "off",

    // Requires the `bugs` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-bugs.md
    "package-json/require-bugs": "off",

    // Requires the `bundleDependencies` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-bundleDependencies.md
    "package-json/require-bundleDependencies": "off",

    // Requires the `contributors` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-contributors.md
    "package-json/require-contributors": "off",

    // Requires the `cpu` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-cpu.md
    "package-json/require-cpu": "off",

    // Requires the `dependencies` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-dependencies.md
    "package-json/require-dependencies": "off",

    // Requires the `description` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-description.md
    "package-json/require-description": "error",

    // Requires the `devDependencies` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-devDependencies.md
    "package-json/require-devDependencies": "off",

    // Requires the `devEngines` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-devEngines.md
    "package-json/require-devEngines": "off",

    // Requires the `directories` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-directories.md
    "package-json/require-directories": "off",

    // Requires the `engines` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-engines.md
    "package-json/require-engines": "off",

    // Requires the `exports` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-exports.md
    "package-json/require-exports": "error",

    // Requires the `files` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-files.md
    "package-json/require-files": "error",

    // Requires the `funding` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-funding.md
    "package-json/require-funding": "off",

    // Requires the `homepage` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-homepage.md
    "package-json/require-homepage": "off",

    // Requires the `keywords` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-keywords.md
    "package-json/require-keywords": "off",

    // Requires the `license` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-license.md
    "package-json/require-license": "error",

    // Requires the `main` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-main.md
    "package-json/require-main": "off",

    // Requires the `man` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-man.md
    "package-json/require-man": "off",

    // Requires the `module` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-module.md
    "package-json/require-module": "off",

    // Requires the `name` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-name.md
    "package-json/require-name": "error",

    // Requires the `optionalDependencies` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-optionalDependencies.md
    "package-json/require-optionalDependencies": "off",

    // Requires the `os` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-os.md
    "package-json/require-os": "off",

    // Requires the `packageManager` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-packageManager.md
    "package-json/require-packageManager": "off",

    // Requires the `peerDependencies` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-peerDependencies.md
    "package-json/require-peerDependencies": "off",

    // Requires the `private` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-private.md
    "package-json/require-private": "off",

    // Requires the `publishConfig` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-publishConfig.md
    "package-json/require-publishConfig": "off",

    // Requires the `repository` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-repository.md
    "package-json/require-repository": "error",

    // Requires the `scripts` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-scripts.md
    "package-json/require-scripts": "off",

    // Requires the `sideEffects` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-sideEffects.md
    "package-json/require-sideEffects": "error",

    // Requires the `type` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-type.md
    "package-json/require-type": "error",

    // Requires the `types` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-types.md
    "package-json/require-types": "off",

    // Requires the `version` property to be present.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/require-version.md
    "package-json/require-version": "error",

    // Enforce either object or shorthand declaration for repository.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/repository-shorthand.md
    "package-json/repository-shorthand": "error",

    // Restricts the range of dependencies to allow or disallow specific types of ranges.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/restrict-dependency-ranges.md
    "package-json/restrict-dependency-ranges": "off",

    // Disallows unnecessary properties in private packages.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/restrict-private-properties.md
    "package-json/restrict-private-properties": "off",

    // Disallows specified top-level properties in package.json.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/restrict-top-level-properties.md
    "package-json/restrict-top-level-properties": "off",

    // Enforce that names for `scripts` are in kebab case (optionally separated by colons).
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/scripts-name-casing.md
    "package-json/scripts-name-casing": "off",

    // Selected collections must be in a consistent order (lexicographical for most; lifecycle-aware for scripts).
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/sort-collections.md
    "package-json/sort-collections": "error",

    // Requires that all peer dependencies are also declared as dev dependencies
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/specify-peers-locally.md
    "package-json/specify-peers-locally": "error",

    // Checks a dependency isn't specified more than once (i.e. in `dependencies` and `devDependencies`)
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/unique-dependencies.md
    "package-json/unique-dependencies": "error",

    // Enforce that the `author` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-author.md
    "package-json/valid-author": "error",

    // Enforce that the `bin` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-bin.md
    "package-json/valid-bin": "error",

    // Enforce that the `bugs` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-bugs.md
    "package-json/valid-bugs": "error",

    // Enforce that the `bundleDependencies` (also: `bundledDependencies`) property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-bundleDependencies.md
    "package-json/valid-bundleDependencies": "error",

    // Enforce that the `config` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-config.md
    "package-json/valid-config": "error",

    // Enforce that the `contributors` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-contributors.md
    "package-json/valid-contributors": "error",

    // Enforce that the `cpu` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-cpu.md
    "package-json/valid-cpu": "error",

    // Enforce that the `description` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-description.md
    "package-json/valid-description": "error",

    // Enforce that the `dependencies` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-dependencies.md
    "package-json/valid-dependencies": "error",

    // Enforce that the `devDependencies` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-devDependencies.md
    "package-json/valid-devDependencies": "error",

    // Enforce that the `devEngines` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-devEngines.md
    "package-json/valid-devEngines": "error",

    // Enforce that the `directories` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-directories.md
    "package-json/valid-directories": "error",

    // Enforce that the `engines` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-engines.md
    "package-json/valid-engines": "error",

    // Enforce that the `exports` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-exports.md
    "package-json/valid-exports": "error",

    // Enforce that the `files` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-files.md
    "package-json/valid-files": "error",

    // Enforce that the `funding` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-funding.md
    "package-json/valid-funding": "error",

    // Enforce that the `homepage` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-homepage.md
    "package-json/valid-homepage": "error",

    // Enforce that the `keywords` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-keywords.md
    "package-json/valid-keywords": "error",

    // Enforce that the `license` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-license.md
    "package-json/valid-license": "error",

    // Enforce that the `main` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-main.md
    "package-json/valid-main": "error",

    // Enforce that the `man` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-man.md
    "package-json/valid-man": "error",

    // Enforce that the `module` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-module.md
    "package-json/valid-module": "error",

    // Enforce that the `optionalDependencies` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-optionalDependencies.md
    "package-json/valid-optionalDependencies": "error",

    // Enforce that the `os` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-os.md
    "package-json/valid-os": "error",

    // Enforce that the `packageManager` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-packageManager.md
    "package-json/valid-packageManager": "error",

    // Enforce that the `peerDependencies` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-peerDependencies.md
    "package-json/valid-peerDependencies": "error",

    // Enforce that the `private` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-private.md
    "package-json/valid-private": "error",

    // Enforce that the `publishConfig` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-publishConfig.md
    "package-json/valid-publishConfig": "error",

    // Enforce that the `repository` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-repository.md
    "package-json/valid-repository": "error",

    // Enforce that the `scripts` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-scripts.md
    "package-json/valid-scripts": "error",

    // Enforce that the `sideEffects` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-sideEffects.md
    "package-json/valid-sideEffects": "error",

    // Enforce that the `type` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-type.md
    "package-json/valid-type": "error",

    // Enforce that the `workspaces` property is valid.
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-workspaces.md
    "package-json/valid-workspaces": "error",

    // Enforce that package names are valid npm package names
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-name.md
    "package-json/valid-name": "error",

    // Enforce that package.json has all properties required by the npm spec
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-package-definition.md
    "package-json/valid-package-definition": "off",

    // Enforce that if repository directory is specified, it matches the path to the package.json file
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-repository-directory.md
    "package-json/valid-repository-directory": "error",

    // Enforce that package versions are valid semver specifiers
    // https://github.com/michaelfaith/eslint-plugin-package-json/blob/v0.91.2/docs/rules/valid-version.md
    "package-json/valid-version": "error",
  },
});
