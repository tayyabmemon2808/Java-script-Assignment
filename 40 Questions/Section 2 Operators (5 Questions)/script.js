// Q1
document.write(
    "Q1. What is the difference between == and ===? Provide a logical example with numbers and strings."
    + "<br><br>" +
    "Ans. == ye sirf value compare karta hai aur === ye value aur data type dono check karta hai . for example please check the code"
)
// Q1 example
let a = 10;
let b = "10";

console.log(a == b);  // output true hoga 
console.log(a === b);  // output false hoga 

document.write("<br><br>");

// Q2
document.write(
    "Q2. Write a code snippet using logical operators (&&, ||) to check if a number is between 10 and 50. "
    + "<br><br>" +
    "Ans. Please check the code"
)

// Q2 example
let num = 25;

if (num >= 10 && num <= 50) {
  console.log("Number is between 10 and 50");
} else {
  console.log("Number is NOT between 10 and 50");
}
if (num < 10 || num > 50) {
  console.log("Number is NOT between 10 and 50");
} else {
  console.log("Number is between 10 and 50");
}

document.write("<br><br>");


// Q3
document.write(
    "Q3. Predict the output of: console.log(5 + '5' - 3); "
    + "<br><br>" +
    "Ans. 52"
)

document.write("<br><br>");
// Q4
document.write("Q4. Explain why NaN === NaN is false. "
    + "<br><br>" +
    "Ans. java script ki marzi "
)

document.write("<br><br>");

// Q5
document.write("Q5. Write code using ternary operator to check if a student passed (marks ≥ 50) or failed. "
    + "<br><br>" +
    "Ans. Please check the code "
)

// Q5 example

let marks =80;
let result = (marks >= 50 ) ? "Passed" : "Failed";
console.log(result);