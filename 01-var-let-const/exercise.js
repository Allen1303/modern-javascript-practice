// ============================================================
// EXERCISE 1 — var, let, const, Hoisting & Temporal Dead Zone
// ============================================================
// Topics covered:
//   • var (legacy) — function-scoped, hoisted, re-declarable
//   • let           — block-scoped, not hoisted to usable value
//   • const         — block-scoped, must be initialised, not reassignable
//   • Hoisting      — what gets moved to the top of scope at runtime
//   • Temporal Dead Zone (TDZ) — the period where let/const exist but
//                                 cannot be accessed yet
//
// INSTRUCTIONS
//   Read each task carefully. Fill in the blanks or fix the code so
//   that every console.log produces the EXPECTED OUTPUT shown.
//   Do NOT change any console.log lines — only edit the code around them.
// ============================================================


// ------------------------------------------------------------------
// TASK 1 — Choosing the right declaration keyword
//
// Rules to remember:
//   • Use const  when the binding will NEVER be reassigned.
//   • Use let    when the value will change over time.
//   • Avoid var  in modern code (but you must understand it).
//
// Fix the three declarations below so the expected output is produced.
// ------------------------------------------------------------------

var username = "allen";          // ← should this be const or let?
var score    = 0;                // ← will be reassigned later — right keyword?
var MAX_SCORE = 100;             // ← this never changes — right keyword?

score = score + 42;

console.log(username);   // EXPECTED: "allen"
console.log(score);      // EXPECTED: 42
console.log(MAX_SCORE);  // EXPECTED: 100


// ------------------------------------------------------------------
// TASK 2 — Block scope
//
// `let` and `const` are confined to the { } block they are declared in.
// `var` leaks out of blocks (but NOT out of functions).
//
// Predict, then verify: which variables are accessible here?
// Fill in the blanks marked ???
// ------------------------------------------------------------------

{
  let   blockLet   = "I am block-scoped";
  const blockConst = "Me too";
  var   blockVar   = "I leak out";
}

// console.log(blockLet);    // ← would this throw? Comment explains why.
// console.log(blockConst);  // ← would this throw? Comment explains why.

console.log(blockVar);   // EXPECTED: "I leak out"

// YOUR ANSWER (as a comment):
// blockLet and blockConst would throw a ReferenceError because ___________


// ------------------------------------------------------------------
// TASK 3 — Hoisting with var
//
// `var` declarations are hoisted to the top of their function/global scope
// and initialised with `undefined`. The assignment stays in place.
//
// Without moving any lines, what does the log print?
// Replace ??? with your prediction, then run to verify.
// ------------------------------------------------------------------

console.log(hoistedVar);   // EXPECTED: ???   (fill this in before running)
var hoistedVar = "now I have a value";
console.log(hoistedVar);   // EXPECTED: "now I have a value"


// ------------------------------------------------------------------
// TASK 4 — Temporal Dead Zone (TDZ)
//
// `let` and `const` are also hoisted, but they live in the TDZ from
// the start of the block until their declaration line is reached.
// Accessing them in the TDZ throws a ReferenceError.
//
// The code below will throw. Reorder the two lines so it works.
// Do NOT change what is logged — only reorder declarations/assignments.
// ------------------------------------------------------------------

console.log(greeting);          // EXPECTED: "hello"
let greeting = "hello";


// ------------------------------------------------------------------
// TASK 5 — const with objects
//
// const prevents REASSIGNMENT of the binding, but the value itself
// (if it's an object or array) can still be mutated.
//
// Make the code below work without changing the const declaration.
// ------------------------------------------------------------------

const user = { name: "allen", level: 1 };

// YOUR CODE HERE — update the level to 5 without reassigning `user`

console.log(user.level);   // EXPECTED: 5
console.log(user.name);    // EXPECTED: "allen"


// ------------------------------------------------------------------
// BONUS CHALLENGE — spot the bug
//
// The function below is supposed to count down from 3.
// It logs 3, 3, 3 instead of 3, 2, 1. Fix it with one keyword change.
// ------------------------------------------------------------------

function countdown() {
  for (var i = 3; i > 0; i--) {
    setTimeout(() => console.log(i), 0);
  }
}

// Uncomment when ready to test:
// countdown();
// EXPECTED (after fix): 3  2  1   (order may vary slightly due to event loop)
// HINT: which keyword makes `i` a new binding per loop iteration?
