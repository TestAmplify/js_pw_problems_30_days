/**********************************************************
Day 7 — Loops & Functions (SOLUTIONS + EXPLANATIONS)
Run: node day_7_loops_functions.js
**********************************************************/

// 1) For loop — Count 1..5
console.log("\n1) For loop 1..5");
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// 2) While loop — Count down 5..1
console.log("\n2) While loop 5..1");
let n = 5;
while (n >= 1) {
  console.log(n);
  n--;
}

// 3) Do..while — sum 1..3
console.log("\n3) Do..while sum 1..3");
let i = 1, sum = 0;
do {
  sum += i;
  i++;
} while (i <= 3);
console.log("Sum:", sum);

// 4) Break — stop at 4
console.log("\n4) Break at 4");
for (let k = 1; k <= 10; k++) {
  if (k === 4) break;
  console.log(k);
}

// 5) Continue — skip 3
console.log("\n5) Continue skip 3");
for (let k = 1; k <= 5; k++) {
  if (k === 3) continue;
  console.log(k);
}

// 6) forEach — iterate array
console.log("\n6) forEach");
[2, 4, 6].forEach(v => console.log("Value:", v));

// 7) Function greet(name)
console.log("\n7) Function greet");
function greet(name) {
  return `Hello, ${name}`;
}
console.log(greet("Ada"));

// 8) add(a,b)
console.log("\n8) add(a,b)");
function add(a, b) {
  return a + b;
}
console.log(add(3, 7));

// 9) Default params power(base, exp=2)
console.log("\n9) power(base, exp=2)");
function power(base, exp = 2) {
  return base ** exp;
}
console.log(power(5));    // 25
console.log(power(2, 3)); // 8

// 10) sumArray(nums)
console.log("\n10) sumArray(nums)");
function sumArray(nums) {
  let total = 0;
  for (const num of nums) total += num;
  return total;
}
console.log(sumArray([5, 10, 15])); // 30