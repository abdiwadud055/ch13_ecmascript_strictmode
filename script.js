"use strict";

// 1. Variables (ES6)
let name = "Alice";
const age = 25;

// 2. Template literal (ES6)
let intro = `My name is ${name} and I am ${age} years old`;
console.log(intro);

// 3. Arrow function (ES6)
const add = (a, b) => {
  return a + b;
};

console.log("Sum:", add(5, 3));

// 4. Block scope (ES6)
{
  let x = 10;
  const y = 20;
  console.log("Inside block:", x, y);
}

// 5. Array with ES6 methods
let numbers = [1, 2, 3, 4];

let doubled = numbers.map((num) => num * 2);
console.log("Doubled:", doubled);

// 6. Strict mode effect (prevents mistakes)
// y = 100; ❌ Error (not declared variable)

//What you learned
//🟢 ECMAScript (ES6)
//let, const
//Arrow functions () => {}
//Template strings `Hello ${name}`
//Array methods like .map()
//🔴 Strict Mode ("use strict")
//Stops unsafe code
//Prevents undeclared variables
//Makes code safer and more predictable
