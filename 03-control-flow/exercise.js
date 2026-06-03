// ============================================================
// EXERCISE 3 — Control Flow
// ============================================================
// Topics covered:
//   • if / else if / else
//   • Ternary operator  (condition ? valueIfTrue : valueIfFalse)
//   • ?? (nullish coalescing)
//   • for loops
//   • for...of  (iterating values)
//   • for...in  (iterating keys — and why to be careful)
//   • Semi-colons (why they matter / ASI pitfalls)
//
// INSTRUCTIONS
//   Fill in every ??? and write any code marked YOUR CODE HERE.
//   Do NOT change the console.log calls — only the logic above them.
// ============================================================


// ------------------------------------------------------------------
// TASK 1 — if / else if / else
//
// Write a function `classify` that receives a numeric score (0–100)
// and returns a grade string according to these rules:
//   90–100 → "A"
//   80–89  → "B"
//   70–79  → "C"
//   60–69  → "D"
//   0–59   → "F"
// ------------------------------------------------------------------

function classify(score) {
  // YOUR CODE HERE
}

console.log(classify(95));  // EXPECTED: "A"
console.log(classify(83));  // EXPECTED: "B"
console.log(classify(74));  // EXPECTED: "C"
console.log(classify(61));  // EXPECTED: "D"
console.log(classify(42));  // EXPECTED: "F"


// ------------------------------------------------------------------
// TASK 2 — Ternary operator
//
// Rewrite this if/else as a single ternary expression.
// Store the result in `label`.
// ------------------------------------------------------------------

const temperature = 18;

// REPLACE the block below with ONE ternary line assigning to `label`
let label;
if (temperature >= 20) {
  label = "warm";
} else {
  label = "cold";
}

console.log(label);   // EXPECTED: "cold"

// Now make it a one-liner using ternary (write it below):
const labelOneLiner = ???;
console.log(labelOneLiner); // EXPECTED: "cold"


// ------------------------------------------------------------------
// TASK 3 — Nullish coalescing (??)
//
// ?? returns the RIGHT side only when the left side is null or undefined.
// It does NOT treat 0 or "" as falsy (unlike ||).
//
// Fill in the ??? to make the expected outputs work.
// ------------------------------------------------------------------

const userInput = null;
const defaultName = "Guest";

const displayName = userInput ?? defaultName;
console.log(displayName);   // EXPECTED: "Guest"

const userScore = 0;
const fallbackScore = 10;

const finalScore = userScore ?? fallbackScore;
console.log(finalScore);    // EXPECTED: 0   ← because 0 is not null/undefined

// What would `finalScore` be if you used || instead of ??? Write your answer:
// ANSWER: ??? — because ||  treats 0 as _______


// ------------------------------------------------------------------
// TASK 4 — for loop
//
// Write a for loop that builds a string of all even numbers
// from 2 to 10 (inclusive), separated by commas.
// ------------------------------------------------------------------

let evens = "";

// YOUR CODE HERE (use a standard for loop)

console.log(evens);   // EXPECTED: "2,4,6,8,10"


// ------------------------------------------------------------------
// TASK 5 — for...of vs for...in
//
// for...of → iterates over VALUES  (arrays, strings, Sets, Maps…)
// for...in → iterates over KEYS    (object properties — use with caution on arrays)
// ------------------------------------------------------------------

const fruits = ["apple", "banana", "cherry"];

// 5a — Use for...of to log each fruit in uppercase
// YOUR CODE HERE
// EXPECTED:
// "APPLE"
// "BANANA"
// "CHERRY"


const product = { name: "Widget", price: 9.99, inStock: true };

// 5b — Use for...in to log each key and value like: "name: Widget"
// YOUR CODE HERE
// EXPECTED:
// "name: Widget"
// "price: 9.99"
// "inStock: true"


// ------------------------------------------------------------------
// BONUS — ASI (Automatic Semicolon Insertion) trap
//
// Predict what this returns. Then add the missing semicolon to fix it.
// ------------------------------------------------------------------

function getObject() {
  return   // ← ASI inserts a semicolon HERE — what does this function return?
  {
    value: 42
  }
}

console.log(getObject());  // EXPECTED BEFORE FIX: ???
                           // EXPECTED AFTER  FIX: { value: 42 }

// YOUR FIX: move the opening brace to the same line as return
