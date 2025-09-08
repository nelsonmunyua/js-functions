// calculating the area
// This function takes two parameters: length & width (l,w)

function calculateArea(length, width) {
    return length * width;
}
// 5 && 10 are arguments passed when we invoke the (calculateArea function)

// This prints the result (which is 50) to the console
console.log(calculateArea(5, 10));

//question two


//This demonstrates the use of preset parameters
function calculateArea(length = 1, width = 1) {
    return length * width;
}
// 5 && 10 are arguments passed when we invoke the (calculateArea function)

// This prints the result (which is 50) to the console

//This prints the value when there are no arg passed
console.log("Area with no arg:", calculateArea());

//This prints the value when the arg is present
console.log("Area with one arg:", calculateArea(8));


//question 3


/**
 * Defines a function called greet that takes a name as a parameter and returns a greeting string.
 */
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet('John'))

/**
 * Defines a function called processGreeting that takes a function and a name as parameters.
 * Inside, it calls the passed-in function with the name and returns the result.
 */
function processGreeting(func, name) {
    return func(name);
}

// Call processGreeting with the greet function and your name

const name = "Alice";

const greetingMessage = processGreeting(greet, name); 

// Print the result to the console
console.log(greetingMessage)
//console.log(greet('John'))

//question 4

/**
 * Rewrites the greet function as an arrow function.
 * Takes a name as a parameter and returns a greeting string.
 */
const greet = name => `Hello, ${name}!`;
console.log(name1)
/**
 * Defines a function called processGreeting that takes a function and a name as parameters.
 * Inside, it calls the passed-in function with the name and returns the result.
 */
function processGreeting(func, name) {
  return func(name);
}


// Call processGreeting with the new arrow function greet and a name
const name1 = "Alice";
const greetingMessage1 = processGreeting(greet, name);

// Print the result to the console
console.log(greetingMessage);

//question 5


//This does not return from (fetchData) directly because of the asynchronous delay
//Using a callback ensures the result is processed after the data is ready
function fetchData(callback) {
    setTimeout(() => {
        callback('Data succesfully fetched!');
    }, 2000);
}

function displayData(data) {
    console.log(data);
}

fetchData(displayData);

//question 6(a)


//It returns undefind --> because variable declarations are hoisted to the top
console.log(myVar);
var myVar = "Hello World";

//question 6(b)


//It returns the output (Hello from a function)
// This is because function declaralation are fully hoisted
sayHello();
function sayHello() {
    console.log("Hello from a function!");
}


