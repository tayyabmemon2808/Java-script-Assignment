// Q1
document.write(
  " Q1.Normal function define karo jo 2 numbers ka sum return kare." +
    "<br><br>" +
    "Ans. Please check the code",
);
// Q1 Example
function sum(a, b) {
  return a + b;
}
console.log(sum(8, 13));

document.write("<br><br>");
// Q2
document.write(
  "Q2. Arrow function likho jo kisi string ko uppercase kare." +
    "<br><br>" +
    "Ans. Please Check the code",
);
// Q2 Example
let newstr = (str) => {
  return str.toUpperCase();
};
console.log(newstr("sukkur"));
document.write("<br><br>");

// Q3
document.write(
  "Q3. Anonymous function ka example do jo setTimeout me use ho. " +
    "<br><br>" +
    "Ans. Please Check the code",
);
// Q3 Example
setTimeout(function () {
  console.log("Welcome To SMIT");
}, 5000);

document.write("<br><br>");
//Q4
document.write(
  "Q4. Function me parameter aur return ka example do." +
    "<br><br>" +
    "Ans. Please Check the code",
);
// Q4 example
function multiply(x, y) {
  return x * y;
}
let result = multiply(4, 5);
console.log(result);
// Is code main x aur  y parameters hain aur return x * y value return kar raha hai.
document.write("<br><br>");
// Q5

document.write(
  "Q5. Function ke andar loop ka example do (1 se 10 print). " +
    "<br><br>" +
    "Ans. Please Check the code",
);
// Q5 example
function printnum() {
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}
printnum();

document.write("<br><br>");
document.write(
  "Q6. Function ke andar nested if else ka example do (marks grading system). " +
    "<br><br>" +
    "Ans. Please Check the code",
);
// Q6 example

function Grade(marks) {
  if (marks >= 50) {
    if (marks >= 90) {
      console.log("A Grade");
    } else if (marks >= 75) {
      console.log("B Grade");
    } else {
      console.log("C Grade");
    }
  } else {
    console.log("Fail");
  }
}

Grade(92); 

document.write("<br><br>");
document.write(
    "Q7. Explain karo: Function ke benefits aur use case. "
     +
    "<br><br>" +
    "Ans.   Function Ke benefits = code reusable hota hai ,  Bar bar same logic likhne ki zarurat nahi , use case = Jab bar bar same kaam karna ho  "
)

