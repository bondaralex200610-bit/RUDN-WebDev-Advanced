import { describe, expect, it } from "vitest";
import { createToken, readToken } from "../token.ts";

describe("token", () => {
  it("creates and reads token payload", () => {
    const token = createToken({ sub: "7", role: "moderator" });
    expect(readToken(token)).toMatchObject({ sub: "7", role: "moderator" });
  });

  it("rejects malformed token", () => {
    expect(() => readToken("not-a-token")).toThrow();
  });
});
