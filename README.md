# Module 01 — Variables & Syntax

## Exercises

| # | File | Concepts |
|---|------|----------|
| 1 | `01-var-let-const/exercise.js` | `var`, `let`, `const`, hoisting, TDZ, block scope |
| 2 | `02-types-and-typeof/exercise.js` | Primitive types, `typeof`, `null`/`NaN` quirks, loose vs strict equality |
| 3 | `03-control-flow/exercise.js` | `if/else`, ternary, `??`, `for`, `for...of`, `for...in`, ASI |
| 4 | `04-exceptions-and-coercion/exercise.js` | `try/catch/finally`, `throw`, error types, `instanceof`, defensive coding |
| 5 | `05-capstone-user-profile-form/index.html` | **Capstone mini-app** — open in browser |

## How to work through these

1. Open an exercise file in Neovim.
2. Read the task comment and the expected output.
3. Write your solution above the `console.log`.
4. Run with `node exercise.js` (exercises 1–4) or open in a browser (exercise 5).
5. Compare actual output to expected output in the comments.

For the capstone (`05/index.html`), open it directly in your browser — no server needed.
Implement the four stub functions inside the `<script>` block. The UI lights up as each one works correctly.

## Key things to know cold by the end of this module

- Why `typeof null === "object"` (historical bug — never fixed)
- Why `NaN !== NaN` (and which built-in checks for it correctly)
- The difference between the TDZ and `undefined` hoisting
- When `??` behaves differently from `||`
- Why `finally` always runs
- The difference between `throw new TypeError` and `throw new RangeError`
- What `Object.freeze()` does (and what it doesn't do)
