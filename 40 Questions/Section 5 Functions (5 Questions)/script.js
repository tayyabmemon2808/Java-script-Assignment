// Q1
document.write(
    "Q1. Write a normal function that takes two numbers and returns the maximum. "
    + "<br><br>" +
    "Ans. Please Check the code"
)
// Q1 Example
function m(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}
console.log(m(56,76));

document.write("<br><br>");
// Q2
document.write(
    "Q2. Convert the function from Q21 to arrow function.  "
    + "<br><br>" +
    "Ans. Please Check the code"
)
// Q2 Example

let n = (a, b) => {
  if (a > b) {
    return a;
  } else {
    return b;
  }
};
console.log(n(123,743));


document.write("<br><br>");
// Q3
document.write(
    "Q3.  Write an anonymous function that prints 'Hello World' after 2 seconds."
    + "<br><br>" +
    "Ans. Please Check the code"
)
// Q3 Example

setTimeout(function(){
    console.log("Hello World");
},2000 );

document.write("<br><br>");
// Q4
document.write(
    "Q4. Explain parameter default values with a function example"
    + "<br><br>" +
    "Ans. Agar hum aik function Banaye us main parameters de dain aur parameter ko aik  value de dain  aur argument main koi value na dain tou jab hum function ko call karain tou parameters  ki default value use ho jaye"
)
// Q4 Example

function s (name = "guest"){
    console.log("Welcome " +  name );
}
s("Tayyab");// Output welcome Tayyab aaye ga
s(); //Output welcome guest aaye ga
document.write("<br><br>");

// Q5
document.write(
    "Q5. Write a function that takes an array of numbers and returns an array of squared values using map(). "
    + "<br><br>" +
    "Ans. Please Check the code"
)
// Q5 Example
let arr = [ 4,5,6];
let newarr = arr.map((n) => {
    return n * n ;
}
)
console.log(newarr);
