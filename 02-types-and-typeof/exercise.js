// ============================================================
// EXERCISE 2 — Primitive Types & the typeof Operator
// ============================================================
// Topics covered:
//   • The 7 primitive types: string, number, boolean, undefined,
//     null, symbol, bigint
//   • typeof operator — returns a string label for a value's type
//   • Type quirks: typeof null, NaN's type, typeof undeclared vars
//   • Loose vs strict equality and type coercion basics
//
// INSTRUCTIONS
//   Fill in every ??? so the console.log produces the EXPECTED OUTPUT.
//   Where asked to write code, write it above the console.log line.
// ============================================================


// ------------------------------------------------------------------
// TASK 1 — Identifying primitives with typeof
//
// typeof always returns one of these strings:
//   "string" | "number" | "boolean" | "undefined" |
//   "object"  | "function" | "symbol" | "bigint"
//
// Replace each ??? with the string typeof will return.
// ------------------------------------------------------------------

console.log(typeof "hello");        // EXPECTED: ???
console.log(typeof 42);             // EXPECTED: ???
console.log(typeof 3.14);           // EXPECTED: ???
console.log(typeof true);           // EXPECTED: ???
console.log(typeof undefined);      // EXPECTED: ???
console.log(typeof null);           // EXPECTED: ???   ← famous JS quirk!
console.log(typeof {});             // EXPECTED: ???
console.log(typeof []);             // EXPECTED: ???   ← another quirk
console.log(typeof function(){}); // EXPECTED: ???
console.log(typeof Symbol());       // EXPECTED: ???
console.log(typeof 9007199254740993n); // EXPECTED: ???


// ------------------------------------------------------------------
// TASK 2 — NaN (Not a Number)
//
// NaN is the result of an invalid numeric operation.
// It has the type "number" — which is counterintuitive but important.
// NaN is the ONLY value in JS that does not equal itself.
// ------------------------------------------------------------------

const badMath = 0 / 0;
const alsoNaN = parseInt("banana");

console.log(typeof badMath);          // EXPECTED: "number"
console.log(badMath === badMath);     // EXPECTED: false  ← NaN quirk

// YOUR CODE HERE — use the correct built-in to check if a value is NaN
// (hint: do NOT use === NaN)
const isItNaN = ???;

console.log(isItNaN);                 // EXPECTED: true


// ------------------------------------------------------------------
// TASK 3 — undefined vs null
//
// undefined — a variable declared but never assigned a value
// null      — intentional absence of a value (you set it on purpose)
//
// Declare a variable called `nothing` that is intentionally empty
// (not undefined — make a deliberate choice).
// ------------------------------------------------------------------

// YOUR CODE HERE

console.log(nothing);                 // EXPECTED: null
console.log(typeof nothing);          // EXPECTED: "object"   ← the null quirk
console.log(nothing === undefined);   // EXPECTED: false
console.log(nothing == undefined);    // EXPECTED: true  ← loose equality quirk


// ------------------------------------------------------------------
// TASK 4 — Type coercion in arithmetic
//
// JS silently converts types in expressions. Predict the outputs.
// Replace each ??? with your prediction BEFORE running.
// ------------------------------------------------------------------

console.log("5" + 3);     // EXPECTED: ???   (concatenation or addition?)
console.log("5" - 3);     // EXPECTED: ???
console.log("5" * "2");   // EXPECTED: ???
console.log(true + 1);    // EXPECTED: ???
console.log(false + 1);   // EXPECTED: ???
console.log(null + 1);    // EXPECTED: ???
console.log(undefined + 1); // EXPECTED: ???


// ------------------------------------------------------------------
// TASK 5 — Strict equality vs loose equality
//
// === checks VALUE and TYPE — no coercion
// ==  checks VALUE only    — coerces types first
//
// Predict each result then verify.
// ------------------------------------------------------------------

console.log(0 == false);    // EXPECTED: ???
console.log(0 === false);   // EXPECTED: ???
console.log("" == false);   // EXPECTED: ???
console.log("" === false);  // EXPECTED: ???
console.log(null == undefined);  // EXPECTED: ???
console.log(null === undefined); // EXPECTED: ???

// YOUR COMMENT: In your own words, why should you almost always use ===?
// ANSWER: ___________________________________________________________


// ------------------------------------------------------------------
// BONUS — typeof on an undeclared variable
//
// Accessing an undeclared variable normally throws a ReferenceError.
// typeof is the ONE operator that won't throw — it returns "undefined".
// This is used as a safe "does this global exist?" check.
// ------------------------------------------------------------------

console.log(typeof neverDeclaredVar); // EXPECTED: "undefined"  (no error!)

// Why is this useful? Uncomment and complete the comment below:
// USE CASE: This pattern is handy when ______________________________
