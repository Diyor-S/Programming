// Functions.js

// Function definition/declaration/statement - the typical way to define functions
// Keyword "function" + an identifier + (<args>) + curly braces block-scope -> function scope "{}"
function getName() {
  return "D";
}

console.log(getName());

// Function expressions - are another way to define the functions, and these kind of functions can be "anonymous" functions without a name.
// Here, we are assigning a "function expression" to the variable named "score".
// As we can see here, the function keywrod is used without giving the identifier - a name to the function, tho it is technically possible.
const score = function (number) {
  return `This is the score: ${number}`;
};

// By default we are allowed to skip giving a name to the function expression.
// However, if we need some recursive calls, then we still need to give a name to the function expression so it can refer to itself.
// Here we can see for fibonacci, we are giving a "function expression" a name "fib" so we can call it recursively.
const fibonacci = function fib(n) {
  if (n < 0) return Error("Negative numbers are not allowed.");

  if (n === 0 || n === 1) {
    return n;
  }

  return fib(n - 1) + fib(n - 2);
};

// Official docs refer to usage of "function expressions", they are useful when working with higher order functions and closures.
// When we pass one function to another it comes in handy using function expression instead of standard declaration.
