/**********************************************************
Day 11 — ES6+ Features (SOLUTIONS + EXPLANATIONS)
Run: node day_11_es_plus_features.js
**********************************************************/

// 1) Arrow
const greet = name => `Hi, ${name}`;
console.log("\n1)", greet("Sam"));

// 2) Template literal
const user = "john", env = "staging";
const msg = `User ${user} on ${env}`;
console.log("\n2)", msg);

// 3) Destructuring objects
const cfg = { baseUrl: "x", timeout: 3000 };
const { baseUrl: url, timeout: t } = cfg;
console.log("\n3)", { url, t });

// 4) Destructuring arrays
const arr = ["passed", "failed", "skipped"];
const [first, second, ...remaining] = arr;
console.log("\n4)", { first, second, remaining });

// 5) Spread arrays
const a1 = [1, 2], a2 = [3, 4];
const a3 = [...a1, ...a2];
console.log("\n5)", a3);

// 6) Spread objects
const oa = { x: 1 }, ob = { y: 2, x: 9 };
const oc = { ...oa, ...ob }; // x becomes 9 (last wins)
console.log("\n6)", oc);

// 7) Default params
const ping = (url = "http://localhost") => `Pinging ${url}`;
console.log("\n7)", ping(), "|", ping("http://example.com"));

// 8) Enhanced object literals
const name = "alice";
const active = true;
const profile = {
  name,
  active,
  login() {
    return `${this.name} logged in`;
  }
};
console.log("\n8)", profile.login());

// 9) Array methods
const tests = [{ id: "T1", status: "passed" }, { id: "T2", status: "failed" }];
console.log("\n9) forEach ids:");
tests.forEach(ti => console.log(ti.id));
const passed = tests.filter(ti => ti.status === "passed");
const labeled = tests.map(ti => `${ti.id}:${ti.status}`);
console.log("passed:", passed, "labeled:", labeled);

// 10) Promise/async preview
function fakeApi(ok = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => ok ? resolve("OK") : reject(new Error("Fail")), 300);
  });
}
fakeApi(false)
  .then(r => console.log("\n10) success:", r))
  .catch(e => console.log("\n10) error:", e.message));
