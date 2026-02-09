// Q1
document.write(
    "Q1. Write a for loop that prints all even numbers from 2 to 20."
    + "<br><br>" +
    "Ans. Please Check the code"
)
// Q1 Example
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}


document.write("<br><br>");
// Q2
document.write(
    "Q2. Write a while loop that prints numbers divisible by 3 between 1 and 30. "
    + "<br><br>" +
    "Ans. Please Check the code"
)
// Q2 Example
let i = 1;

while (i <= 30) {
  if (i % 3 === 0) {
    console.log(i);
  }
  i++;
}


document.write("<br><br>");
// Q3
document.write(
    "Q3.Write a do…while loop that executes at least once and prints numbers 5–1 in reverse."
    + "<br><br>" +
    "Ans. Please Check the code"
)
// Q3 Example
let p = 5;
do {
    console.log(p);
    p--;
}while(p >= 1);

document.write("<br><br>");
// Q4
document.write(
    "Q4. Given an array [1, 2, 3, 4, 5], write a loop to print the sum of all elements. "
    + "<br><br>" +
    "Ans. Please Check the code"
)
// Q4 Example

let arr = [1, 2, 3, 4, 5];
let sum = 0;

for (let n of arr){
    sum = n + sum ;
}
console.log("sum : " + sum  );


document.write("<br><br>");
// Q5
document.write(
    "Q5. Predict output: for(let i=0;i<5;i++){ if(i===3) break; console.log(i); }"
    + "<br><br>" +
    "Ans. output is 0 , 1 , 2"
)


