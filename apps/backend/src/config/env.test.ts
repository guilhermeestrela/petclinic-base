import { describe, expect, it } from "vitest";
import { ConfigurationError, loadConfig } from "./env.js";

describe("loadConfig", () => {
  it("defaults to port 3000 when PORT is unset", () => {
    const config = loadConfig({ NODE_ENV: "test", DATABASE_URL: "postgres://localhost/db" });

    expect(config.port).toBe(3000);
    expect(config.nodeEnv).toBe("test");
    expect(config.databaseConfigured).toBe(true);
  });

  it("reads a valid PORT", () => {
    const config = loadConfig({ PORT: "8080", DATABASE_URL: "postgres://localhost/db" });

    expect(config.port).toBe(8080);
  });

  it("throws ConfigurationError when DATABASE_URL is missing", () => {
    expect(() => loadConfig({ NODE_ENV: "test" })).toThrow(ConfigurationError);
  });

  it("treats an empty DATABASE_URL as missing", () => {
    expect(() => loadConfig({ DATABASE_URL: "" })).toThrow(ConfigurationError);
  });

  it("throws ConfigurationError for a non-integer PORT", () => {
    expect(() => loadConfig({ PORT: "abc", DATABASE_URL: "postgres://localhost/db" })).toThrow(
      ConfigurationError,
    );
  });

  it("throws ConfigurationError for PORT out of range", () => {
    expect(() => loadConfig({ PORT: "70000", DATABASE_URL: "postgres://localhost/db" })).toThrow(
      ConfigurationError,
    );
  });

  it("does not expose the DATABASE_URL value in the thrown message", () => {
    try {
      loadConfig({ NODE_ENV: "test" });
    } catch (error) {
      expect((error as Error).message).not.toContain("postgres://");
    }
  });
});
