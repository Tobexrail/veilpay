import assert from "node:assert";
import { validateIntent } from "../src/intent.js";
assert.deepEqual(validateIntent({to:"x".repeat(30),amount:"50",note:"rent"}),[]);
assert.ok(validateIntent({to:"short",amount:"50"}).length);
assert.ok(validateIntent({to:"x".repeat(30),amount:"0"}).length);
assert.ok(validateIntent({to:"x".repeat(30),amount:"-5"}).length);
assert.ok(validateIntent({to:"x".repeat(30),amount:"5",note:"y".repeat(141)}).length);
console.log("5 intent tests pass");
