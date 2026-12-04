import assert from "node:assert/strict";
import { test } from "node:test";

import { fp, hp, wp } from "./responsive";

test("keeps sizes at their reference dimensions", () => {
  assert.equal(wp(20, 390), 20);
  assert.equal(hp(20, 844), 20);
  assert.equal(fp(20, 390), 20);
});

test("scales within limits on small and large screens", () => {
  assert.equal(wp(20, 351), 18);
  assert.equal(hp(20, 422), 17);
  assert.equal(fp(20, 780), 24);
});
