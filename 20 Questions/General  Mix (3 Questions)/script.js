// Q1
document.write(
    "Q1. Loops aur functions combine karke ek simple calculator function banao. "
      + "<br><br>"+
    "Ans. Please check the code"
)
// Q1 Example

document.write("<br><br>");
// Q2
document.write(
    "Q2. Explain karo break aur continue ka difference loop me. "
    + "<br><br>"+
    "Ans. break loop ko rook deta hai aur continue current iteration ko skip karta hai "
)
document.write("<br><br>");
// Q3
document.write(
    "Q3. Logical operators (&&, ||) ka nested if else me example do. "
        + "<br><br>"+
    "Ans. Please check the code"
)
// Q3 Example
// &&
let marks = 70 ;
let attendance = 85;

if (marks >= 50 && attendance >= 75) {
  if (marks >= 90 && attendance === 100) {
    console.log("Excellent Perfomance");
  } else {
    console.log("Good");
  }
} else {
  console.log("Poor");
}
// || example
if (marks >= 50 || attendance >= 75) {
  if (marks >= 90 ||  attendance === 100) {
    console.log("Excellent Perfomance");
  } else {
    console.log("Good");
  }
} else {
  console.log("Poor");
}
