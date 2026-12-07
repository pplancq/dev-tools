# @pplancq/eslint-config

This package provides a simplified and customizable ESLint configuration for your React/Node.js applications. Whether you are a beginner or an experienced developer, this package helps you configure ESLint with strict rules to ensure better code structure. Based on Airbnb’s ESLint configuration, it includes additional rules for TypeScript files and test files.

## Getting Started

### Prerequisites

- Node.js `^20.19.0 || ^22.13.0 || >=24`
- ESLint `^9.14.0` or `^10.0.0`

### Installation

```shell
npm install --save-dev eslint@^9.14.0 @pplancq/eslint-config
```

For ESLint 10, install `eslint@^10.0.0` instead.

## Usage

### Automatic Configuration

To enable the default configuration automatically, use the following command:

```shell
npx init-eslint-config
```

### Manual Configuration

Alternatively, you can create an `eslint.config.mjs` file in the root of your project:

```javascript
// eslint.config.mjs
import { defineConfig } from "@pplancq/eslint-config";

export default defineConfig({
  enableReact: true,
  enableVitest: true,
});
```

### Options

The following options can be passed to the `defineConfig` function. All options are optional. By default, this configuration includes rules for base, import, and TypeScript files.

| Option                                  | Default                                    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tsFiles                                 | ['**/*.ts?(x)']                            | Patterns for TypeScript files                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| unitTestFiles                           | ['**/*.{test,spec,steps}.{js,jsx,ts,tsx}'] | Patterns for unit test files                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| unitE2eFiles                            | ['tests/**/*.{test,spec}.{js,jsx,ts,tsx}'] | Patterns for end-to-end (E2E) test files (ex: Playwright)                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| enableReact                             | false                                      | Enables rules for React and Testing Library files                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| enableAdditionalReactHooksRules         | false                                      | Opts in to additional React Hooks rules. Applies only when `enableReact` is `true`; these rules will be enabled by default in v8.                                                                                                                                                                                                                                                                                                                                                                     |
| enableReactYouMightNotNeedAnEffectRules | false                                      | Opts in to warnings for unnecessary React effects. Applies only when `enableReact` is `true`; these rules will be enabled by default in v8.                                                                                                                                                                                                                                                                                                                                                           |
| rulesNaming                             | 'legacy'                                   | Naming of `eslint-plugin-import-x` and `eslint-plugin-jsx-a11y-x` rules only. 'legacy' (default) keeps the historical names (`import/xxx`, `jsx-a11y/xxx`); 'modern' uses `import-x/xxx` and `jsx-a11y-x/xxx`. React rules always use their v7 namespaces and are not affected. See [Rules naming](#rules-naming) and the [v6 to v7 migration guide](./MIGRATION.md#v6-to-v7).                                                                                                                        |
| enableVitest                            | false                                      | Enables rules for Vitest files                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| enablePlaywright                        | false                                      | Enables rules for Playwright E2E test files                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| enablePackageJson                       | false                                      | Opts in to package.json linting; planned to default to `true` in v8.                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| enablePrettier                          | 'off'                                      | 'off' disables Prettier integration (default). Recommended when using Prettier separately; install `eslint-config-prettier` to disable conflicting ESLint formatting rules<br/>'on' enables Prettier as an ESLint rule. **Deprecated**, will be removed in the next major release<br/>'disableStyleOnly' disables conflicting ESLint formatting rules without running Prettier as an ESLint rule. Recommended transition option to keep the same behavior as `'on'` while running Prettier separately |
| extendConfig                            | []                                         | Extends the ESLint configuration. With `rulesNaming: 'legacy'`, the `import/*` settings it contains are copied to `import-x/*`                                                                                                                                                                                                                                                                                                                                                                        |

### Rules naming

The `import` and `jsx-a11y` plugins are replaced by their maintained forks, [`eslint-plugin-import-x`](https://github.com/un-ts/eslint-plugin-import-x) and [`eslint-plugin-jsx-a11y-x`](https://github.com/eslint-community/eslint-plugin-jsx-a11y-x), which support ESLint 10. The `rulesNaming` option controls only these plugins. React rules use `react-x/`, `react-dom/`, `react-jsx/`, `@stylistic/`, and `pplancq-react/` in both modes.

The default remains `'legacy'` in v7; the default is planned to switch to `'modern'` in v8.

| `rulesNaming`        | Rules                                                                                | Settings                 |
| -------------------- | ------------------------------------------------------------------------------------ | ------------------------ |
| `'legacy'` (default) | `import/xxx`, `jsx-a11y/xxx`                                                         | `import-x/*` (see below) |
| `'modern'`           | `import-x/xxx`, `jsx-a11y-x/xxx`                                                     | `import-x/*`             |
| Both values          | React rules: `react-x/`, `react-dom/`, `react-jsx/`, `@stylistic/`, `pplancq-react/` | `settings["react-x"]`    |

- The [rules documentation](./docs/rules.md) lists the active names. With `'legacy'`, replace `import-x/` by `import/` and `jsx-a11y-x/` by `jsx-a11y/`; React rule names are unchanged.
- `eslint-plugin-import-x` only reads the `import-x/*` settings, whatever the rules namespace. In `legacy` mode, the `import/*` settings found in `extendConfig` (for example `import/resolver`) are copied automatically to `import-x/*` and a warning lists them.
- See the [v6 to v7 migration guide](./MIGRATION.md#v6-to-v7) for React rule mapping and upgrade steps. The [Rules naming migration guide](./MIGRATION.md#rules-naming-rulesnaming) covers switching import and jsx-a11y rules to `'modern'`.

### package.json linting

Set `enablePackageJson: true` to lint root and workspace `package.json` files. In v7 it defaults to `false` and emits a warning; the planned v8 default is `true` with a temporary opt-out, followed by removal of the option in v9. The pinned `eslint-plugin-package-json` 0.91.2 and `jsonc-eslint-parser` 3.3.0 support this package's advertised Node.js and ESLint versions. Rules match that plugin version's recommended configuration, with no intentional deviations; they are declared explicitly and listed in the [rules documentation](./docs/rules.md).

Include manifests in your lint command, for example `eslint .` or `eslint "src/**/*.{js,ts}" "package.json" "packages/*/package.json"`. To customize rules:

```javascript
export default defineConfig({
  enablePackageJson: true,
  extendConfig: [
    {
      files: ["**/package.json"],
      rules: { "package-json/require-exports": "off" },
    },
  ],
});
```

### React effects rules

Set `enableReactYouMightNotNeedAnEffectRules: true` together with `enableReact: true` to opt in to nine `warn` rules from [`eslint-plugin-react-you-might-not-need-an-effect`](https://github.com/nickjvandyke/eslint-plugin-react-you-might-not-need-an-effect). While the option is `false`, the configuration warns that these rules will be enabled by default in v8. The option has no effect when React is disabled.

Use `extendConfig` to override individual rules:

```javascript
export default defineConfig({
  enableReact: true,
  enableReactYouMightNotNeedAnEffectRules: true,
  extendConfig: [
    {
      rules: {
        "reactYouMightNotNeedAnEffect/no-derived-state": "off",
      },
    },
  ],
});
```

### Additional React Hooks rules

Set `enableAdditionalReactHooksRules: true` together with `enableReact: true` to opt in to additional rules from `eslint-plugin-react-hooks`. In v7, the option defaults to `false` and the configuration warns when React is enabled without opting in; these rules will be enabled by default in v8. The option has no effect when React is disabled. The rules are configured individually rather than by extending the plugin's recommended preset.

Use `extendConfig` to override any individual rule:

```javascript
export default defineConfig({
  enableReact: true,
  enableAdditionalReactHooksRules: true,
  extendConfig: [
    {
      rules: {
        "react-hooks/immutability": "off",
        "react-hooks/incompatible-library": "error",
      },
    },
  ],
});
```

### Prettier Configuration

> ⚠️ **Deprecated:** `enablePrettier: 'on'` is deprecated and will be removed in the next major release.
> It is recommended to use `enablePrettier: 'disableStyleOnly'` and run Prettier separately for formatting.
> This keeps the same behavior as `'on'` without running Prettier as an ESLint rule.

If you use Prettier, install the following package:

```shell
npm install --save-dev prettier
```

Then update your ESLint config:

```javascript
// eslint.config.mjs
import { defineConfig } from "@pplancq/eslint-config";

export default defineConfig({
  enablePrettier: "disableStyleOnly",
});
```

## Rules Documentation

For a complete list of all active ESLint rules in each configuration, please refer to the [Rules Documentation](./docs/rules.md).

## Custom React rules

When `enableReact: true`, the `pplancq-react` plugin enforces these conventions:

- `jsx-boolean-value` prefers shorthand boolean attributes and autofixes `flag={true}` to `flag`.
- `destructuring-assignment` requires destructuring component props, class state, and context.
- `no-multi-comp` limits each file to one React component, including stateless components.

## Migration

For React rules intentionally left off during the migration, see the [future rules memo](./docs/future-rules.md).

To switch to the forks naming (`rulesNaming: 'modern'`), please refer to the [Migration Guide](./MIGRATION.md#rules-naming-rulesnaming).

To upgrade from v6 to v7, including the React rule changes, see the [v6 to v7 migration guide](./MIGRATION.md#v6-to-v7).

If you are upgrading from version 3 to version 4 of `@pplancq/eslint-config`, please refer to the [Migration Guide](./MIGRATION.md#v3-to-v4) for detailed instructions.
