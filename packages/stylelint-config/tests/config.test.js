import { fileURLToPath } from "node:url";
import stylelint from "stylelint";
import { describe, expect, it } from "vitest";

const configFile = fileURLToPath(new URL("../index.js", import.meta.url));

describe("Stylelint configuration", () => {
  it("should lint CSS with the Stylelint 18 standard rules", async () => {
    const result = await stylelint.lint({
      code: "center { color: red; }",
      codeFilename: "example.css",
      configFile,
    });

    expect(result.results[0].warnings.map(({ rule }) => rule)).toContain("selector-no-deprecated");
    expect(result.results[0].invalidOptionWarnings).toEqual([]);
  });

  it("should apply camelCase selectors to SCSS modules", async () => {
    const result = await stylelint.lint({
      code: "$myVariable: red;\n.myButton { color: $myVariable; }\n",
      codeFilename: "example.module.scss",
      configFile,
    });

    expect(result.errored).toBe(false);
    expect(result.results[0].invalidOptionWarnings).toEqual([]);
  });

  it("should reject non-camelCase selectors in SCSS modules", async () => {
    const result = await stylelint.lint({
      code: ".my-button { color: red; }\n",
      codeFilename: "example.module.scss",
      configFile,
    });

    expect(result.results[0].warnings.map(({ rule }) => rule)).toContain("selector-class-pattern");
  });

  it("should fix the order of CSS declarations", async () => {
    const result = await stylelint.lint({
      code: ".button { color: red; display: block; }",
      codeFilename: "example.css",
      configFile,
      fix: true,
    });

    expect(result.code).toContain("display: block; color: red;");
    expect(result.errored).toBe(false);
  });

  it("should support the deprecated Prettier configuration", async () => {
    const result = await stylelint.lint({
      code: ".button{color:red}",
      codeFilename: "example.css",
      configFile: fileURLToPath(new URL("../prettier.js", import.meta.url)),
    });

    expect(result.results[0].warnings.map(({ rule }) => rule)).toContain("prettier/prettier");
    expect(result.results[0].invalidOptionWarnings).toEqual([]);
  });
});
