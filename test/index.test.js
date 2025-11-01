import { describe, it, beforeEach, afterEach } from "node:test";
import assert from "node:assert";
import { minorPatchToZero, resetDeps } from "../index.js";
import * as fs from "node:fs";
import * as path from "node:path";
import { cwd } from "node:process";

describe("minorPatchToZero", () => {
  it("Should reset version without prefix", () => {
    assert.strictEqual(minorPatchToZero("1.2.3"), "1.0.0");
  });

  it("Should reset version with caret prefix", () => {
    assert.strictEqual(minorPatchToZero("^1.2.3"), "^1.0.0");
  });

  it("Should reset version with tilde prefix", () => {
    assert.strictEqual(minorPatchToZero("~2.5.1"), "~2.0.0");
  });

  it("Should handle version with only major.minor", () => {
    assert.strictEqual(minorPatchToZero("3.4"), "3.0.0");
  });

  it("Should handle version with only major", () => {
    assert.strictEqual(minorPatchToZero("5"), "5.0.0");
  });

  it("Should return invalid version unchanged", () => {
    assert.strictEqual(minorPatchToZero("latest"), "latest");
    assert.strictEqual(minorPatchToZero("*"), "*");
  });
});

describe("resetDeps", () => {
  const testDir = path.join(cwd(), "test-temp");
  const testPackagePath = path.join(testDir, "package.json");

  beforeEach(() => {
    // Create test directory
    if (!fs.existsSync(testDir)) {
      fs.mkdirSync(testDir, { recursive: true });
    }
    // Change to test directory
    process.chdir(testDir);
  });

  afterEach(() => {
    // Go back to original directory
    process.chdir(path.join(testDir, ".."));
    // Clean up test directory
    if (fs.existsSync(testDir)) {
      fs.rmSync(testDir, { recursive: true, force: true });
    }
  });

  it("Should reset dependencies to X.0.0", () => {
    const testPackage = {
      name: "test-package",
      dependencies: {
        react: "^18.2.0",
        express: "~4.18.2",
        lodash: "4.17.21",
      },
    };

    fs.writeFileSync(testPackagePath, JSON.stringify(testPackage, null, 2));

    resetDeps();

    const result = JSON.parse(fs.readFileSync(testPackagePath, "utf8"));
    assert.strictEqual(result.dependencies.react, "^18.0.0");
    assert.strictEqual(result.dependencies.express, "~4.0.0");
    assert.strictEqual(result.dependencies.lodash, "4.0.0");
  });

  it("Should exit with error if no package.json exists", () => {
    let exitCode = null;
    const originalExit = process.exit;
    process.exit = (code) => {
      exitCode = code;
      throw new Error(`Process exit called with code ${code}`);
    };

    try {
      resetDeps();
      assert.fail("Should have thrown an error");
    } catch (e) {
      assert.match(e.message, /Process exit called with code/);
    } finally {
      process.exit = originalExit;
    }

    assert.strictEqual(exitCode, 1);
  });

  it("Should exit with error if no dependencies field exists", () => {
    const testPackage = {
      name: "test-package",
    };

    fs.writeFileSync(testPackagePath, JSON.stringify(testPackage, null, 2));

    let exitCode = null;
    const originalExit = process.exit;
    process.exit = (code) => {
      exitCode = code;
      throw new Error(`Process exit called with code ${code}`);
    };

    try {
      resetDeps();
      assert.fail("Should have thrown an error");
    } catch (e) {
      assert.match(e.message, /Process exit called with code/);
    } finally {
      process.exit = originalExit;
    }

    assert.strictEqual(exitCode, 1);
  });
});
