/* STEP 1: Number types (integer, float, and double)
    declare and initialize an integer and a float, then in the console, reveal the number type with typeof(varName) */
var step1a = 50;
var step1b = 3.14;
console.log(step1a + " : " + typeof (step1a));
console.log(step1b + " : " + typeof (step1b));

// Note - there are also different number systems: binary, octal, and hexadecimal

/* STEP 2: Arithmetic operators
+ (addition), - (subtraction), * (multiplication), / (division), % (remainder or modulo) */
var step2a = 20;
var step2b = 5;
// addition
var sum = step2a + step2b;
console.log(sum); // 25
var diff = step2a - step2b;
console.log(diff); // 15
var mul = step2a * step2b;
console.log(mul); // 100
var div = step2a / step2b;
console.log(div); // 4
var mod = step2a % step2b;
console.log(mod); // 0
var operation1 = step2a + step2b * 5 - 25;
console.log(operation1); // 20
var operation2 = (step2a + step2b) * (5 - 25);
console.log(operation2); // -500

/* STEP 3: Increment and decrement operators
++ and -- are mostly found inside loops to move a counter variable to the next value when needed, either up or down. */
var step3 = 20;
console.log(step3++); // 20
console.log(step3); // 21
console.log(++step3); // 22
console.log(step3--); // 22
console.log(step3); // 21
console.log(--step3); // 20

/* STEP 4: Assignment Operators
= (assignment), += (addition assignment), -= (subtraction assignment), *= (multiplication assignment), /= (division assignment) */
var step4 = 30;
var final = 50;
final += step4; // final = final + step4; // 50 + 30;
console.log(final);
final -= step4; // final = final - step4;
console.log(final);
final *= step4; // final = final * step4;
console.log(final);
final /= step4; // final = final / step4;
console.log(final);

/* STEP 5: Comparison Operators
===	(strict equality), !==	(strict-non-equality), < (less than), > (greater than), <= (less than or equal to), >=	(greater than or equal to) */
var step5a = 5;
var step5b = "5";
var step5c = [5];
var step5d = ["5"];

console.log(step5a === step5b); // false
console.log(step5a == step5b); // true

var step5e = 6;
console.log(step5a < step5e);
console.log(step5a > step5e);
console.log(step5a <= 5);
console.log(step5a >= 5);
