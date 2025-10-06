/**********************************************************
Day 8 — Arrays & Objects (SOLUTIONS + EXPLANATIONS)
Run: node day_8_arrays_objects.js
**********************************************************/

// 1) Add to array (push/unshift)
let users = ["john", "jane"];
users.push("admin");
users.unshift("guest");
console.log("\n1)", users);

// 2) First/last access by index
const envs = ["dev", "staging", "prod"];
console.log("\n2) first:", envs[0], "last:", envs[envs.length - 1]);

// 3) slice middle three
const nums = [10, 20, 30, 40, 50];
const mid = nums.slice(1, 4);
console.log("\n3)", mid);

// 4) indexOf/includes
const fruits = ["apple", "banana", "orange"];
console.log("\n4) indexOf banana:", fruits.indexOf("banana"));
console.log("includes grape:", fruits.includes("grape"));

// 5) Object basics
const user = { username: "john", email: "j@test.com", isActive: true };
console.log("\n5) dot:", user.username, "bracket:", user["username"]);

// 6) Update object
user.loginAttempts = 0;
user.loginAttempts = 1;
console.log("\n6)", user);

// 7) Nested object
const config = { creds: { admin: { user: "a", pass: "b" } } };
console.log("\n7) admin user:", config.creds.admin.user);

// 8) Array of objects
const tests = [{ id: "TC1", status: "passed" }, { id: "TC2", status: "failed" }];
const failed = tests.find(t => t.status === "failed");
console.log("\n8) failed id:", failed.id);

// 9) map/filter
const scores = [45, 80, 95];
const passed = scores.filter(s => s >= 60);
const labeled = passed.map(s => `PASS:${s}`);
console.log("\n9) passed:", passed, "labeled:", labeled);

// 10) Combine
const testConfig = { browsers: ["chromium", "firefox", "webkit"], retries: 2 };
console.log("\n10) second browser:", testConfig.browsers[1]);