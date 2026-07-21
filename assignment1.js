//Part 1: 

// Q1:
function q1() {
  const result = Number("123") + 7;
  console.log(result); // 130
}
q1();

// Q2: 
function q2(value) {
  if (!value) return "Invalid";
  return value;
}
console.log(q2(0));    // "Invalid"
console.log(q2("hi")); // "hi"

// Q3: 
function q3() {
  const results = [];
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue; // skip even
    results.push(i);
  }
  console.log(results.join(", ")); // 1, 3, 5, 7, 9
}
q3();

// Q4: 
function q4(arr) {
  return arr.filter((n) => n % 2 === 0);
}
console.log(q4([1, 2, 3, 4, 5])); // [2, 4]

// Q5:
function q5(arr1, arr2) {
  return [...arr1, ...arr2];
}
console.log(q5([1, 2, 3], [4, 5, 6])); // [1, 2, 3, 4, 5, 6]

// Q6:
function q6(num) {
  switch (num) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid day";
  }
}
console.log(q6(2)); // "Monday"

// Q7:
function q7(arr) {
  return arr.map((str) => str.length);
}
console.log(q7(["a", "ab", "abc"])); // [1, 2, 3]

// Q8:
function q8(num) {
  if (num % 3 === 0 && num % 5 === 0) return "Divisible by both";
  if (num % 3 === 0) return "Divisible by 3 only";
  if (num % 5 === 0) return "Divisible by 5 only";
  return "Not divisible by 3 or 5";
}
console.log(q8(15)); // "Divisible by both"

// Q9: 
const square = (n) => n * n;
console.log(square(5)); // 25

// Q10: 
function q10({ name, age }) {
  return `${name} is ${age} years old`;
}
const person = { name: "John", age: 25 };
console.log(q10(person)); // "John is 25 years old"

// Q11:
function q11(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}
console.log(q11(1, 2, 3, 4, 5)); // 15

// Q12: 
function q12() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Success"), 3000);
  });
}
q12().then((msg) => console.log(msg)); // "Success" (after 3 s)

// Q13:
function q13(arr) {
  return Math.max(...arr);
}
console.log(q13([1, 3, 7, 2, 4])); // 7

// Q14:
function q14(obj) {
  return Object.keys(obj);
}
console.log(q14({ name: "John", age: 30 })); // ["name", "age"]

// Q15:
function q15(str) {
  return str.split(" ");
}
console.log(q15("The quick brown fox")); // ["The", "quick", "brown", "fox"]



// Part 2: 


/*

Q1

forEach:
  - An Array method that executes a callback for every element.
  - Cannot be used directly on non-array iterables (Map, Set,
    NodeList) without conversion.
  - Does NOT support break or continue.
  - Always returns undefined.

  Example:
    [1, 2, 3].forEach((n) => console.log(n));

for...of:
  - A language statement that works on ANY iterable: arrays, strings,
    Maps, Sets, NodeLists, generators, etc.
  - Supports break, continue, and return (inside a function).
  - Can be used with async/await directly.

  Example:
    for (const n of [1, 2, 3]) console.log(n);

When to use which:
  - Use forEach when iterating arrays in a functional style and
    you don't need early exit.
  - Use for...of when you need break/continue, iterate non-array
    iterables, or need sequential async/await inside the loop.


──────────────────────────────────────────────────────────────
Q2.

Hoisting:
  JavaScript moves declarations to the top of their scope before
  code executes.

  var — hoisted AND initialized to undefined:
    console.log(x); // undefined  (no error)
    var x = 5;

  Function declarations — fully hoisted (name + body):
    greet(); // "Hello"  (no error)
    function greet() { console.log("Hello"); }

Temporal Dead Zone (TDZ):
  let and const are hoisted but NOT initialized. The period between
  the start of the block and the declaration line is the TDZ.
  Accessing the variable inside the TDZ throws a ReferenceError.

  Example:
    console.log(y); // ReferenceError: Cannot access 'y' before initialization
    let y = 10;

  The TDZ prevents using variables before they are defined, catching
  bugs that var's silent "undefined" would hide.


──────────────────────────────────────────────────────────────
Q3.

== (loose equality):
  Performs TYPE COERCION before comparing — converts one or both
  values to the same type first.

  Examples:
    0  == false    // true  (false coerced to 0)
    "" == false    // true  (both coerced to 0)
    1  == "1"      // true  ("1" coerced to 1)
    null == undefined // true (special rule)

=== (strict equality):
  NO type coercion — compares both VALUE and TYPE.

  Examples:
    1   === "1"          // false  (number vs string)
    0   === false        // false  (number vs boolean)
    null === undefined   // false

Best practice:
  Always prefer === to avoid coercion surprises. Use == only when
  explicitly checking for null/undefined simultaneously:
    value == null  // true for both null and undefined


──────────────────────────────────────────────────────────────
Q4.

Syntax:
  try {
    // code that might throw
  } catch (error) {
    // handle the error
  } finally {
    // always runs — used for cleanup
  }

How it works:
  1. JavaScript runs the try block.
  2. If any statement throws, execution jumps to catch, which receives
     the Error object so the program can recover gracefully.
  3. The finally block always runs (e.g. hide a loading spinner).

Importance in async operations:
  Unhandled rejected promises crash Node.js and are silently
  dropped in browsers, making bugs hard to trace.

  With async/await, wrapping await calls in try-catch is the
  standard way to handle failures:

    async function fetchData(url) {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("HTTP " + response.status);
        return await response.json();
      } catch (error) {
        console.error("Fetch failed:", error.message);
      }
    }

  Without try-catch, a network error would produce an unhandled
  rejection and crash or silently fail.


──────────────────────────────────────────────────────────────
Q5. 

Type Conversion (Explicit):
  The developer intentionally converts a value using built-in 
  functions or constructors.

  Examples:
    Number("42")       // 42       — string to number
    String(100)        // "100"    — number to string
    Boolean(0)         // false    — number to boolean
    parseInt("3.7")    // 3        — string to integer
    parseFloat("3.7")  // 3.7      — string to float
    [1,2].toString()   // "1,2"    — array to string

Type Coercion (Implicit):
  JavaScript automatically converts types during operations
  like +, -, ==, if conditions, template literals, etc.

  Examples:
    "5" + 3       // "53"    — 3 coerced to string (+ prefers strings)
    "5" - 3       // 2       — "5" coerced to number (- is numeric)
    true + 1      // 2       — true coerced to 1
    false + ""    // "false" — false coerced to string
    if (0) {}     // 0 coerced to false, block skipped
    `Age: ${25}`  // "Age: 25" — 25 coerced to string

Key difference:
  Conversion is explicit and predictable — the programmer controls it.
  Coercion is implicit and automatic — JavaScript decides, which can
  produce unexpected results if you are unaware of the rules.
  */
