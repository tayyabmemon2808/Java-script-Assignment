// Q1
document.write(
  "Q1. Write a function that prints prime numbers from 1 to 50 using loops. " +
    "<br><br>" +
    "Ans. Nahi aata",
);
document.write("<br><br>");

// Q2

document.write(
  "Q1. Write a function that takes marks array [30,60,80,45,90] and returns pass/fail status for each student using map().  " +
    "<br><br>" +
    "Ans. ",
);

// Q2 Example

let marks = [30, 60, 80, 45, 90];
function result(marks) {
  return marks.map((mark) => {
    if (mark >= 70) {
      return "pass";
    } else {
      return "fail";
    }
  });
}
console.log(result(marks));

document.write("<br><br>");

// Q3

document.write(
  "Q3. Predict output: for(let i=1;i<=3;i++){ setTimeout(() => console.log(i), 1000); }  " +
    "<br><br>" +
    "Ans. output aaye ga aik second bad = 1, 2 ,3",
);

document.write("<br><br>");

// Q4

document.write(
  "Q4. Explain why for…in is not ideal for arrays and write a better alternative. " +
    "<br><br>" +
    "Ans. Nahi aata",
);

document.write("<br><br>");

//Q5

document.write(
  "Q5. Write a program using loop + nested if else to print numbers from 1–20 and mark even/odd next to each number  " +
    "<br><br>" +
    "Ans. Please Check the code",
);

// Q5 Example

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i + " is even number");
  } else {
    console.log(i + " is odd number");
  }
}
