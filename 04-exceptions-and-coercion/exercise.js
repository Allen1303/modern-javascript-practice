// ============================================================
// EXERCISE 4 — Exceptions, try...catch...finally & Error Types
// ============================================================
// Topics covered:
//   • try...catch
//   • try...catch...finally
//   • Throwing custom errors
//   • Error types: Error, TypeError, RangeError, ReferenceError,
//                  SyntaxError
//   • Re-throwing errors
//   • Defensive coding with type checks before operations
//
// INSTRUCTIONS
//   Fill in every ??? and write any code marked YOUR CODE HERE.
//   The expected outputs show both the happy path and error cases.
// ============================================================


// ------------------------------------------------------------------
// TASK 1 — Basic try...catch
//
// The function `parseJSON` should return the parsed object on success,
// or the string "Invalid JSON" if parsing throws.
//
// JSON.parse() throws a SyntaxError on bad input — catch it.
// ------------------------------------------------------------------

function parseJSON(str) {
  // YOUR CODE HERE
}

console.log(parseJSON('{"name":"allen"}'));  // EXPECTED: { name: 'allen' }
console.log(parseJSON("not json at all"));   // EXPECTED: "Invalid JSON"
console.log(parseJSON('{"x": 1}'));          // EXPECTED: { x: 1 }


// ------------------------------------------------------------------
// TASK 2 — try...catch...finally
//
// `finally` always runs — even if there was an error, even if you
// returned early inside try or catch. Use it for cleanup.
//
// Complete `fetchData` so it:
//   • Tries to parse the input as JSON
//   • Catches errors and logs "Parse failed: <message>"
//   • ALWAYS logs "Fetch attempt complete." in finally
//   • Returns the parsed object, or null on failure
// ------------------------------------------------------------------

function fetchData(rawInput) {
  // YOUR CODE HERE
}

// Run these and read the console carefully:
fetchData('{"id":1,"value":"ok"}');
// EXPECTED console output:
//   "Fetch attempt complete."
// EXPECTED return value: { id: 1, value: 'ok' }

fetchData("broken{{");
// EXPECTED console output:
//   "Parse failed: <some SyntaxError message>"
//   "Fetch attempt complete."
// EXPECTED return value: null


// ------------------------------------------------------------------
// TASK 3 — Throwing your own errors
//
// Use `throw new Error(message)` (or a specific subclass) to signal
// problems in your own code.
//
// Write `divide(a, b)` that:
//   • Throws a TypeError  if either argument is not a number
//   • Throws a RangeError if b is 0
//   • Returns a / b otherwise
// ------------------------------------------------------------------

function divide(a, b) {
  // YOUR CODE HERE
}

// Wrap calls in try/catch to test all branches:
try {
  console.log(divide(10, 2));     // EXPECTED: 5
} catch (e) {
  console.log(e.message);
}

try {
  console.log(divide(10, 0));     // EXPECTED error: "Cannot divide by zero"
} catch (e) {
  console.log(e.message);
}

try {
  console.log(divide("ten", 2));  // EXPECTED error: "Arguments must be numbers"
} catch (e) {
  console.log(e.message);
}


// ------------------------------------------------------------------
// TASK 4 — Checking error types with instanceof
//
// You can handle different error types differently inside one catch.
// ------------------------------------------------------------------

function riskyOperation(input) {
  if (input === null) throw new TypeError("Input cannot be null");
  if (input < 0)      throw new RangeError("Input must be non-negative");
  return Math.sqrt(input);
}

function safeRun(input) {
  try {
    return riskyOperation(input);
  } catch (e) {
    if (e instanceof TypeError) {
      return "Type problem: " + e.message;
    } else if (e instanceof RangeError) {
      return "Range problem: " + e.message;
    } else {
      throw e; // re-throw anything unexpected
    }
  }
}

console.log(safeRun(16));    // EXPECTED: 4
console.log(safeRun(null));  // EXPECTED: "Type problem: Input cannot be null"
console.log(safeRun(-1));    // EXPECTED: "Range problem: Input must be non-negative"


// ------------------------------------------------------------------
// TASK 5 — Defensive validation function
//
// Write `createUser(name, age)` that validates its inputs and throws
// descriptive errors. If valid, returns { name, age, id: <timestamp> }.
//
// Validation rules:
//   • name must be a non-empty string          → TypeError
//   • age  must be a number between 0 and 120  → RangeError
// ------------------------------------------------------------------

function createUser(name, age) {
  // YOUR CODE HERE
}

try {
  const u = createUser("Allen", 28);
  console.log(u.name);  // EXPECTED: "Allen"
  console.log(u.age);   // EXPECTED: 28
  console.log(typeof u.id); // EXPECTED: "number"
} catch (e) {
  console.log(e.message);
}

try {
  createUser("", 28);   // EXPECTED error message: "Name must be a non-empty string"
} catch (e) {
  console.log(e.message);
}

try {
  createUser("Allen", 150); // EXPECTED error message: "Age must be between 0 and 120"
} catch (e) {
  console.log(e.message);
}

try {
  createUser(42, 28);   // EXPECTED error message: "Name must be a non-empty string"
} catch (e) {
  console.log(e.message);
}


// ------------------------------------------------------------------
// BONUS — Error message never swallowed
//
// This is an anti-pattern. Identify what's wrong, then comment your fix.
// ------------------------------------------------------------------

function antiPattern(data) {
  try {
    return JSON.parse(data).value * 2;
  } catch (e) {
    // do nothing — silent failure
  }
}

console.log(antiPattern("broken"));  // returns undefined silently — bad!

// YOUR COMMENT: What two things should this catch block do instead?
// 1. _________________________________________________________________
// 2. _________________________________________________________________
