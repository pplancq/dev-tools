import { ESLint } from "eslint";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineConfig } from "@pplancq/eslint-config";

const createEslint = (options = {}, fix = false) =>
  new ESLint({
    overrideConfigFile: true,
    overrideConfig: defineConfig({ rulesNaming: "modern", ...options }),
    fix,
  });

describe("package.json linting", () => {
  beforeEach(() => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should stay disabled by default and warn until enabled", async () => {
    const defaultConfig = defineConfig({ rulesNaming: "modern" });
    const disabledConfig = defineConfig({ rulesNaming: "modern", enablePackageJson: false });

    expect(defaultConfig).toStrictEqual(disabledConfig);
    expect(console.warn).toHaveBeenCalledWith(
      expect.stringContaining("[enablePackageJson: false] package.json linting will be enabled by default in v8"),
    );
    expect(console.warn).toHaveBeenCalledTimes(2);
    expect(await createEslint().calculateConfigForFile("package.json")).toBeUndefined();
    vi.mocked(console.warn).mockClear();
    createEslint({ enablePackageJson: true });
    expect(console.warn).not.toHaveBeenCalled();
  });

  it.each(["package.json", "packages/example/package.json"])(
    "should lint %s without JavaScript or TypeScript rules",
    async (filePath) => {
      const eslint = createEslint({ enablePackageJson: true, enableReact: true });
      const config = await eslint.calculateConfigForFile(filePath);
      const [result] = await eslint.lintText('{"name":"INVALID NAME","version":"1.0.0"}', { filePath });

      expect(config.rules["package-json/valid-name"][0]).toBe(2);
      expect(config.rules["no-unused-vars"]).toBeUndefined();
      expect(config.rules["import-x/no-unresolved"]).toBeUndefined();
      expect(config.languageOptions.parserOptions.projectService).toBeUndefined();
      expect(result.messages.some((message) => message.ruleId === "package-json/valid-name")).toBeTruthy();
      expect(result.messages.some((message) => message.fatal)).toBeFalsy();
    },
  );

  it.each(["on", "disableStyleOnly"])(
    "should lint manifests with Prettier mode %s when its optional plugin is missing",
    async (enablePrettier) => {
      vi.resetModules();
      vi.doMock("../rules/prettier.js", () => {
        throw new Error("Optional Prettier plugin is missing");
      });

      try {
        // eslint-disable-next-line import-x/extensions
        const { defineConfig: defineWithoutPrettier } = await import("../main.js");
        const eslint = new ESLint({
          overrideConfigFile: true,
          overrideConfig: defineWithoutPrettier({ rulesNaming: "modern", enablePackageJson: true, enablePrettier }),
        });

        const results = await Promise.all(
          ["package.json", "packages/example/package.json"].map((filePath) =>
            eslint.lintText('{"name":"INVALID NAME","version":"1.0.0"}', { filePath }),
          ),
        );
        results.forEach(([result]) => {
          expect(result.messages.some((message) => message.ruleId === "package-json/valid-name")).toBeTruthy();
        });
      } finally {
        vi.doUnmock("../rules/prettier.js");
        vi.resetModules();
      }
    },
  );

  it("should not apply package rules to JavaScript or other JSON files", async () => {
    const eslint = createEslint({ enablePackageJson: true });
    const config = await eslint.calculateConfigForFile("src/example.js");
    const typescriptConfig = await eslint.calculateConfigForFile("src/example.ts");

    expect(config.rules["no-unused-vars"][0]).toBe(2);
    expect(config.rules["package-json/valid-name"]).toBeUndefined();
    expect(typescriptConfig.rules["package-json/valid-name"]).toBeUndefined();
    expect(await eslint.calculateConfigForFile("other.json")).toBeUndefined();
  });

  it("should fix sortable dependency collections", async () => {
    const eslint = createEslint({ enablePackageJson: true }, true);
    const [result] = await eslint.lintText(
      '{"name":"example","version":"1.0.0","dependencies":{"z":"1.0.0","a":"1.0.0"}}',
      { filePath: "package.json" },
    );

    expect(Object.keys(JSON.parse(result.output).dependencies)).toStrictEqual(["a", "z"]);
  });

  it("should allow consumers to override individual rules", async () => {
    const eslint = createEslint({
      enablePackageJson: true,
      extendConfig: [{ files: ["**/package.json"], rules: { "package-json/valid-name": "off" } }],
    });
    const [result] = await eslint.lintText('{"name":"INVALID NAME","version":"1.0.0"}', {
      filePath: "package.json",
    });

    expect(result.messages.some((message) => message.ruleId === "package-json/valid-name")).toBeFalsy();
    expect(result.messages.some((message) => message.ruleId === "package-json/require-description")).toBeTruthy();
  });

  it("should reject JSON comments", async () => {
    const eslint = createEslint({ enablePackageJson: true });
    const [result] = await eslint.lintText('{/* comment */ "name":"example"}', { filePath: "package.json" });

    expect(result.messages.some((message) => message.fatal)).toBeTruthy();
  });
});
