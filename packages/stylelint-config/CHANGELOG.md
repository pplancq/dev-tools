# 7.0.0 (2026-12-07)

### 🎉 Features

- ⚠️  **stylelint-config:** remove Prettier integration ([#2064](https://github.com/pplancq/dev-tools/pull/2064))
- ⚠️  **stylelint-config:** support Stylelint 18 ([#2061](https://github.com/pplancq/dev-tools/pull/2061))

### ⚠️  Breaking Changes

- **stylelint-config:** remove Prettier integration  ([#2064](https://github.com/pplancq/dev-tools/pull/2064))
- **stylelint-config:** support Stylelint 18  ([#2061](https://github.com/pplancq/dev-tools/pull/2061))\
  require Stylelint 18 and Node.js ^22.22.2, ^24.15.0 or >=26.0.0.

### 📦 Dependencies

- **deps:** update dependency eslint-config-prettier to ^10.1.9 ([#2032](https://github.com/pplancq/dev-tools/pull/2032))

### ❤️ Thank You

- Paul PLANCQ
- pplancq @pplancq

## 6.1.8 (2026-11-16)

### 📦 Dependencies

- **deps:** update dependency stylelint-config-recess-order to ^7.10.0 ([#2001](https://github.com/pplancq/dev-tools/pull/2001))

## 6.1.7 (2026-11-09)

### 📦 Dependencies

- **deps:** update dependency stylelint-config-recess-order to ^7.9.0 ([#1983](https://github.com/pplancq/dev-tools/pull/1983))
- **deps:** update dependency stylelint-order to ^8.1.3 ([#1978](https://github.com/pplancq/dev-tools/pull/1978))

## 6.1.6 (2026-10-26)

### 📦 Dependencies

- **deps:** update dependency stylelint-order to ^8.1.2 ([#1949](https://github.com/pplancq/dev-tools/pull/1949))
- **deps:** update dependency stylelint-config-recess-order to ^7.8.2 ([#1963](https://github.com/pplancq/dev-tools/pull/1963))



## 6.1.4 (2026-09-30)

### 📦 Dependencies

- Updated @pplancq/eslint-config to 6.1.4

## 6.1.3 (2026-09-21)

### 📦 Dependencies

- Updated @pplancq/eslint-config to 6.1.3

## 6.1.2 (2026-09-15)

### 📦 Dependencies

- Updated @pplancq/eslint-config to 6.1.2

## 6.1.1 (2026-08-27)

### 📦 Dependencies

- Updated @pplancq/eslint-config to 6.1.1
- **deps:** update dependency stylelint-config-recess-order to ^7.8.0 ([#1867](https://github.com/pplancq/dev-tools/pull/1867))

## 6.1.0 (2026-08-14)

### 🎉 Features

- **stylelint-config:** deprecate prettier integration ([a4433735](https://github.com/pplancq/dev-tools/commit/a4433735))

### 📦 Dependencies

- Updated @pplancq/eslint-config to 6.1.0

### ❤️ Thank You

- Paul PLANCQ

# 6.0.0 (2026-08-03)

### 🎉 Features

- ⚠️  **stylelint-config:** migrate to stylelint-config-recess-order ([fdee5e6](https://github.com/pplancq/dev-tools/commit/fdee5e6))
- ⚠️  **stylelint-config:** use stylelint-config-standard-scss and restructure rules ([9aef819](https://github.com/pplancq/dev-tools/commit/9aef819))

### ♻️ Code Refactoring

- **stylelint-config:** remove dynamic require for rule resolution ([b7feee5](https://github.com/pplancq/dev-tools/commit/b7feee5))
- **dev-tools:** update quotes to double quotes for consistency ([6b2d557](https://github.com/pplancq/dev-tools/commit/6b2d557))

### 📚 Documentation

- **stylelint-config:** update README with configuration details and migration steps ([d8301c9](https://github.com/pplancq/dev-tools/commit/d8301c9))

### ⚠️  Breaking Changes

- **stylelint-config:** migrate to stylelint-config-recess-order  ([fdee5e6](https://github.com/pplancq/dev-tools/commit/fdee5e6))
  CSS property ordering now follows recess-order instead of the previous custom order. Consuming projects may need to reformat their stylesheets.
- **stylelint-config:** use stylelint-config-standard-scss and restructure rules  ([9aef819](https://github.com/pplancq/dev-tools/commit/9aef819))
  class naming convention now enforces BEM for non-module files and camelCase for CSS modules. stylelint-config-standard-scss adds additional SCSS rules that may require code changes in consuming projects.

### 📦 Dependencies

- Updated @pplancq/eslint-config to 6.0.19

### ❤️ Thank You

- Paul PLANCQ



## @pplancq/stylelint-config [5.0.3](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@5.0.2...@pplancq/stylelint-config@5.0.3) (2026-04-13)

### Bug Fixes

* **deps:** update dependency stylelint-config-recommended-scss to ^17.0.1 ([#1656](https://github.com/pplancq/dev-tools/issues/1656)) ([1b6a347](https://github.com/pplancq/dev-tools/commit/1b6a347010569f363012daae97183a7cf15b8d89))

## @pplancq/stylelint-config [5.0.2](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@5.0.1...@pplancq/stylelint-config@5.0.2) (2026-03-23)

### Bug Fixes

* **deps:** update dependency stylelint-order to ^8.1.1 ([#1622](https://github.com/pplancq/dev-tools/issues/1622)) ([1beaa31](https://github.com/pplancq/dev-tools/commit/1beaa314e11593c25e6761362c9764d3266009a3))

## @pplancq/stylelint-config [5.0.1](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@5.0.0...@pplancq/stylelint-config@5.0.1) (2026-03-16)

### Bug Fixes

* **deps:** update dependency stylelint-order to v8 ([#1610](https://github.com/pplancq/dev-tools/issues/1610)) ([25ef401](https://github.com/pplancq/dev-tools/commit/25ef4010b8814cbfcd397ea1813738c0c50f4676))

## @pplancq/stylelint-config [5.0.0](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@4.1.0...@pplancq/stylelint-config@5.0.0) (2026-01-29)

### ⚠ BREAKING CHANGES

* **stylelint-config:** Drop CommonJS support. See the [README](https://github.com/pplancq/dev-tools/blob/main/packages/stylelint-config/README.md) for migration instructions.

### Features

* **stylelint-config:** migrate to ESM and update configuration files ([f6b8912](https://github.com/pplancq/dev-tools/commit/f6b8912a3dcad9c07f0fba57546abbe4128b9947))

## @pplancq/stylelint-config [4.1.0](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@4.0.6...@pplancq/stylelint-config@4.1.0) (2026-01-20)

### Features

* **stylelint-config:** implement stylelint-order plugin for property ordering ([b605077](https://github.com/pplancq/dev-tools/commit/b60507766e6aac0e0d020e17875562fee1ce3fbc))

## @pplancq/stylelint-config [4.0.6](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@4.0.5...@pplancq/stylelint-config@4.0.6) (2025-10-13)

### Bug Fixes

* **deps:** update dependency stylelint-config-standard to ^39.0.1 ([700b800](https://github.com/pplancq/dev-tools/commit/700b800839f0f81eaf607560447f96730cfaec66))


### Dependencies

* **@pplancq/eslint-config:** upgraded to 5.0.9

## @pplancq/stylelint-config [4.0.5](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@4.0.4...@pplancq/stylelint-config@4.0.5) (2025-10-06)

### Bug Fixes

* **deps:** update dependency stylelint-config-recommended-scss to ^16.0.2 ([c76a288](https://github.com/pplancq/dev-tools/commit/c76a2888dae2afe63667d52c269db8785a003c53))


### Dependencies

* **@pplancq/eslint-config:** upgraded to 5.0.8

## @pplancq/stylelint-config [4.0.4](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@4.0.3...@pplancq/stylelint-config@4.0.4) (2025-09-15)

### Bug Fixes

* **deps:** update dependency stylelint-config-recommended-scss to ^16.0.1 ([eb7515f](https://github.com/pplancq/dev-tools/commit/eb7515f8ca806ac294127209ef3beb72d86d1d34))


### Dependencies

* **@pplancq/eslint-config:** upgraded to 5.0.5

## @pplancq/stylelint-config [4.0.3](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@4.0.2...@pplancq/stylelint-config@4.0.3) (2025-08-11)

### Bug Fixes

* **deps:** update dependency stylelint-config-recommended-scss to v16 ([65c14f1](https://github.com/pplancq/dev-tools/commit/65c14f15be0eafeaf583f9c60c37a95d2b85c337))

## @pplancq/stylelint-config [4.0.2](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@4.0.1...@pplancq/stylelint-config@4.0.2) (2025-08-04)

### Bug Fixes

* **deps:** update dependency stylelint-config-standard to v39 ([34df824](https://github.com/pplancq/dev-tools/commit/34df82449af2441b1fe660de748377d0768fd2dc))

## @pplancq/stylelint-config [4.0.1](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@4.0.0...@pplancq/stylelint-config@4.0.1) (2025-05-26)

### Bug Fixes

* **deps:** update dependency stylelint-config-recommended-scss to ^15.0.1 ([a5e4695](https://github.com/pplancq/dev-tools/commit/a5e4695fadd2a49973621a8395299af413518333))

## @pplancq/stylelint-config [4.0.0](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@3.1.1...@pplancq/stylelint-config@4.0.0) (2025-05-13)

### ⚠ BREAKING CHANGES

* **stylelint-config:** Node.js less than 22 support.
* **stylelint-config:** stylelint less than 16.16.0 from peer dependencies.

### Bug Fixes

* **deps:** update dependency stylelint-config-recommended-scss to v15 ([d37ac01](https://github.com/pplancq/dev-tools/commit/d37ac01deb437dca66017c58a66f41ad1c2cfa44))
* **stylelint-config:** update node engine requirement to >=22 ([613e22b](https://github.com/pplancq/dev-tools/commit/613e22b7d581070dbe784e342c04e04c2f1c2fda))
* **stylelint-config:** update stylelint peer dependency to v16.16.0 ([55efaa4](https://github.com/pplancq/dev-tools/commit/55efaa4168abd9c8ac80ca98c8064e95eb8215fe))

## @pplancq/stylelint-config [3.1.1](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@3.1.0...@pplancq/stylelint-config@3.1.1) (2025-04-14)

### Bug Fixes

* **deps:** update dependency stylelint-config-standard to v38 ([841bedd](https://github.com/pplancq/dev-tools/commit/841beddd14bd44130d80a82856ebcf635f41f517))

## @pplancq/stylelint-config [3.1.0](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@3.0.0...@pplancq/stylelint-config@3.1.0) (2025-02-10)

### Features

* **stylelint-config:** add selector-pseudo-class-no-unknown rule with global ignore ([a07cbea](https://github.com/pplancq/dev-tools/commit/a07cbea5516b7b53c2a8a389b54eb59556750a9c)), closes [#747](https://github.com/pplancq/dev-tools/issues/747)

## @pplancq/stylelint-config [3.0.0](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@2.1.1...@pplancq/stylelint-config@3.0.0) (2025-01-20)

### ⚠ BREAKING CHANGES

* **stylelint-config:** Bumps stylelint ^16.2.1 to ^16.13.0 the minimum requirements

### Bug Fixes

* **stylelint-config:** bump stylelint from 16.2.1 to 16.13.0 ([d50f38b](https://github.com/pplancq/dev-tools/commit/d50f38bea6b37a887256e185abcbce4e5d5f831c))
* **deps:** update dependency stylelint-config-standard to v37 ([c293137](https://github.com/pplancq/dev-tools/commit/c2931370cd098ebe7576c8a331510f585db8d32c))

## @pplancq/stylelint-config [2.1.1](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@2.1.0...@pplancq/stylelint-config@2.1.1) (2024-10-15)

### Bug Fixes

* **deps:** update dependency stylelint-config-pretty-order to ^0.7.0 ([875ebd7](https://github.com/pplancq/dev-tools/commit/875ebd731b4393601653f303c4255441254dc04e))

## @pplancq/stylelint-config [2.1.0](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@2.0.2...@pplancq/stylelint-config@2.1.0) (2024-05-06)


### Features

* **dev-tools:** add minimal nodejs versions for each package ([0d8447a](https://github.com/pplancq/dev-tools/commit/0d8447a6f4e26ff9cb28baac8434020156d5dac0))

## @pplancq/stylelint-config [2.0.2](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@2.0.1...@pplancq/stylelint-config@2.0.2) (2024-04-16)

## @pplancq/stylelint-config [2.0.1](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@2.0.0...@pplancq/stylelint-config@2.0.1) (2024-03-20)


### Reverts

* **dev-tool:** add package-lock when execute npm postversion ([1e83fe7](https://github.com/pplancq/dev-tools/commit/1e83fe7ee8d2529ce3b85e1abb56968171ee01ff))

## @pplancq/stylelint-config [2.0.0](https://github.com/pplancq/dev-tools/compare/@pplancq/stylelint-config@1.0.0...@pplancq/stylelint-config@2.0.0) (2024-03-12)


### ⚠ BREAKING CHANGES

* **stylelint-config:** The default configuration no longer supports the stylelint-prettier plugin.\
You must now install prettier and stylelint-prettier separately and use the alternative configuration.\
To use is alternative configuration, replace `"stylelint": { "extends": ["@pplancq/stylelint-config/prettier"] }` to your `package.json`.

### Features

* **stylelint-config:** prettier made fully optional ([984aa69](https://github.com/pplancq/dev-tools/commit/984aa694f0fe41a5293196ca90c640bba83596ec))

## @pplancq/stylelint-config 1.0.0 (2024-02-05)


### Features

* **stylelint-config:** add base css config front standard css ([95e639a](https://github.com/pplancq/dev-tools/commit/95e639aa8776dc2748be58ffb95a0089a6199f76))
* **stylelint-config:** add base scss config front standard scss ([4cde47a](https://github.com/pplancq/dev-tools/commit/4cde47a247531855594947728b9c636dbc79a036))
* **stylelint-config:** add plugin prettier rule ([54aa699](https://github.com/pplancq/dev-tools/commit/54aa6998b44656eeadb2b29e2e03af299a6ffe54))
* **stylelint-config:** add script for init stylelint ([e1e3f96](https://github.com/pplancq/dev-tools/commit/e1e3f961d781c26ea14e6afb32ac3bca38a80abf))
