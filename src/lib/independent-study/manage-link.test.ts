import assert from "node:assert/strict";
import { test } from "node:test";
import { manageToken, readToken } from "./manage-link";

process.env.MANAGE_LINK_SECRET = "test";

test("a link opens only the plan it was made for", () => {
  const token = manageToken("sub_abcdef");
  assert.equal(readToken(token), "sub_abcdef");
  assert.equal(readToken(token.replace("sub_abcdef", "sub_abcdeg")), null);
  assert.equal(readToken(`${token.slice(0, -1)}${token.endsWith("A") ? "B" : "A"}`), null);
  for (const bad of [undefined, "", "sub_abcdef", [token], `${token}x`]) assert.equal(readToken(bad), null);
});

test("a link made with another secret is refused", () => {
  const token = manageToken("sub_abcdef");
  process.env.MANAGE_LINK_SECRET = "changed";
  assert.equal(readToken(token), null);
});
