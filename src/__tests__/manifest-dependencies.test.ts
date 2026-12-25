import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const manifest = JSON.parse(readFileSync(path.resolve(__dirname, "../../package.json"), "utf8"));

// The Google OAuth connector holds the client that this connector needs to
// connect an account. Without the edge the host could remove it underneath.
describe("cinatra.dependencies", () => {
  it("requires the Google OAuth connector at runtime", () => {
    expect(manifest.cinatra.dependencies).toEqual([
      {
        packageName: "@cinatra-ai/google-oauth-connector",
        kind: "connector",
        edgeType: "runtime",
        requirement: "required",
        versionConstraint: { kind: "semver-range", range: "^0.1.0" },
      },
    ]);
  });
});
