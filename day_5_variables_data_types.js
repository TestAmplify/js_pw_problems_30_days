/**********************************************************
Day 5 — Variables & Data Types (BEGINNER PRACTICE PACK)
Run: node day_5_variables_data_types.js
**********************************************************/

// 1) Declare & print basic variables
// Problem: Store a user's name, age, and student status, then print a sentence.
// Steps: 1) Use let/const  2) Build a message  3) console.log it
const firstName = "Ada";
let age = 19;
const isStudent = true;

console.log(`1) ${firstName} is ${age} years old. Student: ${isStudent}`);
// Expected output: 1) Ada is 19 years old. Student: true


// 2) Update a variable (let vs const)
// Problem: Start with a score of 0, then add 10.
// Steps: 1) Use let for changeable value  2) Reassign  3) Print
let score = 0;
score = score + 10;
console.log("2) Score is now:", score);
// Expected output: 2) Score is now: 10


// 3) Strings: concatenation vs template literals
// Problem: Build a greeting two ways.
// Steps: 1) Use +  2) Use template literal with backticks
const greetingPlus = "Hello, " + firstName + "!";
const greetingTemplate = `Hello, ${firstName}!`;
console.log("3) Plus:", greetingPlus);
console.log("   Template:", greetingTemplate);
// Expected output: Hello, Ada! (both lines)


// 4) Numbers: total price calculation
// Problem: Price x quantity + tax; watch out for string numbers.
// Steps: 1) Convert with Number()  2) Compute total  3) toFixed for money
const price = "19.99";     // <- comes as a string
const qty = "3";
const taxRate = 0.07;      // 7%
const subtotal = Number(price) * Number(qty);
const total = subtotal + subtotal * taxRate;
console.log("4) Total = $", total.toFixed(2));
// Expected output: Total = $ 64.17


// 5) Booleans: simple validation
// Problem: Check if password length >= 8, print true/false.
// Steps: 1) Measure length  2) Compare  3) Log result
const password = "pass1234";
const isStrong = password.length >= 8;
console.log("5) Strong password:", isStrong);
// Expected output: Strong password: true


// 6) Undefined vs null
// Problem: Show undefined (not set) vs null (intentionally empty).
// Steps: 1) Declare without value  2) Set another to null  3) Log both
let middleName;          // undefined
let nickname = null;     // intentionally no nickname yet
console.log("6) middleName =", middleName, "| nickname =", nickname);
// Expected output: middleName = undefined | nickname = null


// 7) typeof operator
// Problem: Print the data type of several values.
// Steps: 1) Use typeof  2) Log each
console.log("7) Types:",
  typeof firstName,  // string
  typeof age,        // number
  typeof isStudent,  // boolean
  typeof middleName, // undefined
  typeof nickname    // object (quirk of JS for null)
);
// Expected output: string number boolean undefined object


// 8) Conversions: string ⇄ number
// Problem: Turn "42" into 42 and back to "42".
// Steps: 1) Number() or parseInt()  2) String() to convert back
const asNumber = Number("42");
const backToString = String(asNumber);
console.log("8) asNumber:", asNumber, "backToString:", backToString);
// Expected output: asNumber: 42 backToString: 42


// 9) Floating-point gotcha (0.1 + 0.2)
// Problem: Show the precision issue and one simple display fix.
// Steps: 1) Add 0.1 + 0.2  2) Use toFixed(2) for money-like display
const weirdSum = 0.1 + 0.2;            // 0.30000000000000004
console.log("9) Raw sum:", weirdSum);
console.log("   Display (2dp):", Number(weirdSum.toFixed(2)));
// Expected output: Raw sum: 0.30000000000000004  |  Display (2dp): 0.3


// 10) BigInt & constants
// Problem: Hold a very large ID and show const cannot be reassigned.
// Steps: 1) Use BigInt with 'n'  2) Print  3) (Commented) show reassign error
const hugeId = 98765432101234567890n;
console.log("10) Huge ID (BigInt):", hugeId);
// The next line would throw an error if uncommented:
// hugeId = 1n; // ❌ TypeError: Assignment to constant variable
// Expected output: Huge ID (BigInt): 98765432101234567890n