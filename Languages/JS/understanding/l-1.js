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

// There is also "call() or apply()" methods that can be used on the "Function" object. Typically for dynamic objects.
const user = {
  name: "D",
  age: 10,
};

function greetUser(message) {
  // Did we get this?
  console.log(this);
  //   console.log(Object.hasOwn(this, "name"));
  //   console.log(Object.hasOwn(this, "age"));
  //
  //   console.log("What attrs we got from 'this'?");

  return `Message provided: ${message}, and the one who sent them is: ${this.name}, with age: ${this.age}`;
}

// console.log(greetUser.call(user, "Hello World!"));

wrongUser = {
  notName: "D",
  notAge: 10,
};

greetUser.call(wrongUser, "Try changing the things."); // We need to get the issue.
// We got it right, that caused the issue.
// Now let's try bind()

const brandNewGreetUser = greetUser.bind(user);

console.log(brandNewGreetUser("Hey, how is it going?"));

// And now, if we try to actually pass another for the 'this' it should reject.
console.log(
  brandNewGreetUser.call(wrongUser, "Attempting to pass the wrong user."),
);
// And yes, so bind just freezes the this, so call can no longer refer to any other this at all.
// This actually gives the stability. Cause as we could see, our function relied on the this object having
// two properties like name and age, and we need to somehow pass the exact object that has those properties.
// Another object not having any of those properties is gonna cause the issues with the function.

greetUser.apply; // apply is the same as call with the sole exception of how it passes the args, not comma separated args, but as an array of args.
