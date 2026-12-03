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

// We need to note that `hoisting` concept works with function declaration/statement/definition. With functions expressions it does NOT work.

// There is also the concept of `Immediately Invoked Function Expressions`.
// Basically we just wrap the function declaration/statement/definition without a name into () and call it immediately.

(function () {
  console.log(
    "Hello from Function Expression that is invoked immediately after declaration.",
  );
})();

// Let's try to give it a name:
(function iife() {
  console.log("Gave a name to function expression the IIFE one.");
})();

// Basically IIFE support giving a name as well, so no issues on this part.
// I discovered the very basic thing that I wasn't really paying attention to, the expressions that are expected to be evaluated.
// The assignment operator not only in JS, but in Python and many other languages, expects the `expression` not a statement.
// Which is exactly why we have the section with `function expressions` which are if we look closely, seem to be almost the same
// As function declaration/definition/statement. So JS treats that as an expression and evaluates that to comply with the rules of the
// assignment operator expecting the expression, not a statement.
const value = (function bar() {
  console.log(
    "The bar executes immediately and saves the result under `value` variable.",
  );
})();

console.log(value); // My bad, we are actually not returning anything from a function expression to save under variable `value`.
// It returned `undefined`.

// Functions and Scopes.
// Functions define their own scope after {} which is the body of the function.
// The variables defined are allocated on stack, except for the objects allocated on heap explicitly with corresponding language syntax.
// The scope as follows:
// Within the global scope we can access anything on the global scope.
// A function defined on global scope can access everything within the global scope.
// A function defined within another function can access variables and functions, classes in global scope and the ones defined within the
// parent function.
// The conclusion is that, the scope goes from higher to lower levels, lower aka inner scopes can view everything in their outer aka higher scopes.
// While the higher scopes can not access the variables or definitions within the inner, meaning lower scopes.

let userName = "S"; // Defined in the global scope

// Function defined in the global scope, it can access the `userName` from the global scope.
function globalFunc() {
  console.log(
    `Just a basic global func accessing global scope var: ${userName}`,
  );
}

// Another function defined within the global scope, at the same time considered to be the parent function to inner one.
function globalParentFunc() {
  const parentFuncVar = "PPP";

  // Inner function, that can access the variables from the global scope and from the Parent function.
  function innerFunc() {
    console.log(
      `Inner function accesses the 'userName' from the global scope: ${userName}`,
    );
    console.log(
      `Inner function accesses the 'parentFuncVar' from parent function scope: ${parentFuncVar} `,
    );
  }

  innerFunc();
}

globalFunc();
globalParentFunc();

// So today, we are talking about the Closures.
// There is a decent amount of text in the mdn documentation about them.

// So the thing the JS devs call a `closure` is most commonly a `function body`. Probably because we access the variables from
// outer or enclosing scopes within the function body that they refer to it as a closure.
//
// Basically what they say is: a closure is any source of code that refers to some variables, and that closure "remembers" those variables.
// What do they mean by that? Well, the functions relieve the memory after they are done executing, but if we refer to some variable from
// for example enclosing scope (the parent function) from an inner function, the only way to access the inner function is often by calling
// the parent function. So calling a parent function means after its done executing and if that returns a function, then that function actually
// refers to the variable that `no longer exists` because parent scope is done executing. Therefore we need some way to actually store that reference
// somewhere so if the inner function is returned from the parent function and called later on, that parent function's variable that inner function
// referred is still there, meaning we are storing a reference to that variable. Depending on the programming language the implementation may vary.
// But the core concept that we need to store some useful references to variables from outer scopes, while avoiding violation of basic function rule like
// relieving all the variables within the function's local scope remains untouched.

// Create a `const` = non-rebinding variable and assign function expression to it
const domesticAnimal = function (petName) {
  // another const one with function expression assigned
  const getPetName = function () {
    // Return the name from enclosing scope, which means the closure variable.
    return petName;
  };

  // returning the reference to the inner function that we can call later on.
  return getPetName;
};

// Calling the parent (enclosing/outer function which returns the refernce to the inner getPetName function)
const myAnimal = domesticAnimal("Dragon Dog");
console.log(`This is my pet's name: ${myAnimal()}`); // Calling the getPetName function.

// Another day of look at the functions, and there is a concept of `scope chaining`
// The pattern where there are multiple functions like parent, inner and inner-most functions,
// the inner-most function has access to all of those outer functions because they form the scope chaining.
// They form closures if the inner-most functions references any of the outer functions. To pass that closure variable
// down the scope chain.

function parent() {
  const var1 = "parent var1";
  const var2 = "parent var2";

  function inner() {
    const petName = "fery";

    function innerMost() {
      console.log(`Innermost refers to var2: ${var2}`);
      console.log(`Also refers to the inner function's pet var: ${petName}`);
    }

    console.log(`Inner function that refers to var1: ${var1}`);

    return innerMost;
  }
  return inner;
}

// Calling the parent should return the inner function that stores the closure var of the parent function 'var1'.
// And then returns the reference to the inner function.
const innerFunction = parent();

// And then if we call the innerFunction, it would return the innerMost function that again forms a closure to store the petName var, as well
// as the innerMost function recevies the 'var2' variable of the outermost `parent` function as a result of scope chaining. In other words,
// the innerMost receives the reference and stores the closure, because the inner function stores the variable and passes the reference to it
// to the innerMost function.
const innerMostFunction = innerFunction();

// And if we call the innerMost funtion we have no issues, because even though the variables of parent and inner functions were released from the call stack,
// the innerMost function retrieves the references from the closure vars that are stored within itself under the hood.
innerMostFunction();

// There are name conflicts and they are resolved in a way that inner-most scope in the chain takes the highest precedence, while the outermost one takes the lowest.
// There is also concept called `lexical environment` or `lexical scope` which we would need to cover.

// Alright, yet another day of function exploration, now we are going to talk about the default parameters and the rest parameters in Javascript.
// Well, in Python, we had the positional and named (keyword) arguments. But here, in Javascript, we have default parameters, and
// so called "rest" parameters. We would need to understand this, especially needed for React.

// Basically the default parameters of the function look like this:
function func1(a, b = 1) {
  return a + b;
}
// Above, the b has the default value of 1.
// In fact, all parameters of the functions have "default value" which is undefined.

function func2(a, b) {
  a =
    typeof a === "undefined"
      ? "Variable a is undefined, therefore, assigning string text.\n"
      : a;
  b =
    typeof b === "undefined"
      ? "This is b's default value when the b is undefined."
      : b;
  return a + b;
}

// We are calling the func2 without passing any args, but there should not cause any issues here.
const result = func2(); // This call to the function would have raised a TypeError as it lacks two args.
console.log(result);

// The issue with the javascript comes when we try to use the parameters within the function to perform
// some operations with them. And if they are undefined calling the + on undefined type of course is gonna produce an error.
// Because undefined does not support the + operation at all.

// We have seen that before using the variable in JS, we could check and assign proper default value, if the parameter is undefined.
// Unlike Python that requires args for the positional params.

// Now let's talk about the "rest" parameters. So the meaning already suggests that rest means all of the others.
// And if we see the example for it:

function func3(typicalVariable, anotherTypicalVariable, ...rest) {
  console.log(
    `These are our typical variable 1: ${typicalVariable} and typical variable 2: ${anotherTypicalVariable}`,
  );

  // Do something here...

  console.log(`And these are the "rest" variables which is an array: ${rest}`);
}

func3(); // oops, we got here two undefined typical vars, and ... NOTHING.

func3("Hello", "World", "First", "Second", 3, 4, "Fifth", 6.0, 7.5, 9, "ten");
// The program output as we can see:
// These are our typical variable 1: Hello and typical variable 2: World
// And these are the "rest" variables which is an array: First,Second,3,4,Fifth,6,7.5,9,ten

// Quick conclusion about the "...rest" parameters, it is basically like Python's *args - the tuple of positional arguments.
//  The ...rest, should come in the end of parameter list!
