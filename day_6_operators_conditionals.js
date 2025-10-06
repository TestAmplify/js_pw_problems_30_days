/**********************************************************
Day 6 — Operators & Conditionals (SOLUTIONS + EXPLANATIONS)
Run: node day_6_operators_conditionals.js
**********************************************************/

// 1) Arithmetic operators ( + - * / % ** )
console.log("\n1) Arithmetic basics");
const price = 20;
const qty = 3;
const subtotal = price * qty;          // 60
const tax = subtotal * 0.1;            // 6
const total = subtotal + tax;          // 66
const remainderExample = 10 % 3;       // 1
const exponentExample = 2 ** 3;        // 8
console.log({ subtotal, tax, total, remainderExample, exponentExample });
// Expected: { subtotal: 60, tax: 6, total: 66, remainderExample: 1, exponentExample: 8 }


// 2) Comparison operators (==, ===, !=, !==, >, <, >=, <=)
console.log("\n2) Comparison operators");
const a = "5";
const b = 5;
console.log("a == b:", a == b);   // true (loose equality — converts types)
console.log("a === b:", a === b); // false (strict equality — no type conversion)
console.log("7 > 5:", 7 > 5);     // true
console.log("7 <= 7:", 7 <= 7);   // true
console.log("a !== b:", a !== b); // true


// 3) Logical operators (&&, ||, !)
console.log("\n3) Logical operators");
const isLoggedIn = true;
const hasRoleAdmin = false;
console.log("Admin access:", isLoggedIn && hasRoleAdmin); // false
console.log("Show login prompt:", !isLoggedIn);           // false
console.log("Can view public page:", isLoggedIn || true); // true


// 4) Truthy & Falsy quick check (common in conditionals)
console.log("\n4) Truthy / Falsy");
const values = [0, 1, "", "hello", null, undefined, "0", [], {}];
values.forEach(v => console.log(v, "=>", Boolean(v)));
// 0, "", null, undefined are falsy; most others are truthy


// 5) If / else if / else
console.log("\n5) If / Else If / Else");
const score = 78;
if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C"); // expected for 78
} else {
  console.log("Grade: D/F");
}


// 6) Ternary operator (condition ? a : b)
console.log("\n6) Ternary operator");
const age = 17;
const entry = age >= 18 ? "Allowed" : "Denied";
console.log("Entry:", entry); // "Denied"


// 7) Switch statement (great for menu/flags/status codes)
console.log("\n7) Switch statement");
const statusCode = 404;
switch (statusCode) {
  case 200:
    console.log("OK");
    break;
  case 201:
    console.log("Created");
    break;
  case 404:
    console.log("Not Found"); // expected
    break;
  default:
    console.log("Unknown status");
}


// 8) Short-circuit tricks (|| and && for defaults)
console.log("\n8) Short-circuiting");
const inputName = ""; // empty string is falsy
const displayName = inputName || "Guest"; // fallback to "Guest"
console.log("displayName:", displayName); // "Guest"

const isProUser = true;
isProUser && console.log("Welcome, Pro!"); // runs only if true


// 9) Combining conditions (grouping with parentheses)
console.log("\n9) Combining conditions");
const country = "US";
const cartTotal = 120;
const isFreeShipping = (country === "US" && cartTotal >= 100) || cartTotal >= 200;
console.log("Free shipping?", isFreeShipping); // true


// 10) Practical mini-task: login validator
console.log("\n10) Practical: Login validator");
function validateLogin(user, pass) {
  if (!user || !pass) return "Missing credentials";      // falsy guard
  if (user === "admin" && pass === "Test1!") return "success";
  if (user === "admin") return "wrong password";
  return "user not found";
}
console.log(validateLogin("admin", "Test1!")); // success
console.log(validateLogin("admin", "oops"));   // wrong password
console.log(validateLogin("", "Test1!"));      // Missing credentials
console.log(validateLogin("guest", "x"));      // user not found