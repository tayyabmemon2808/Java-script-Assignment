// Q1
document.write(
  "Q1. Explain shallow copy vs deep copy of an array with examples." +
    "<br><br>" +
    "Ans. Shallow copy array ka reference copy hota hai. agar hum copy array main kuch change karain ge tou original array bhi change hoga. " +
    "<br><br>" +
    "Deep Copy main kuch change karain ge tou original array change nahi hoga",
);
// Q1 Example

// Shallow copy

let a = [0, 1, 2];
let b = a;
b.push(3);
console.log(a);

// Deep copy

let c = [...a];
c.push(4);
console.log(c);

document.write("<br><br>");

// Q2
document.write(
  "Q2. Write a code to remove the second element from ['Ali', 'Ahmed', 'Sara'] using splice(). " +
    "<br><br>" +
    "Ans. Please check the code",
);
// Q2 Example
let names = ["Ali", "Ahmed", "Sara"];
names.splice(1, 1);
console.log(names);

document.write("<br><br>");

// Q3
document.write(
  "Q3.Write a code using forEach() to print only strings with more than 3 letters. " +
    "<br><br>" +
    "Ans. Please check the code",
);
// Q3 Example

let arr = ["Day", "Knife", "Sun", "Tree"];
arr.forEach((items) => {
  if (items.length > 3) {
    console.log(items);
  }
});

document.write("<br><br>");

// Q4
document.write(
  "Q4. Using filter(), find all numbers greater than 50 in [45, 60, 30, 90, 55]" +
    "<br><br>" +
    "Ans. Please check the code",
);
// Q4 Example

let numbers = [45, 60, 30, 90, 55];
let result = numbers.filter((num) => {
  return num > 50;
});
console.log(result);

document.write("<br><br>");

// Q5
document.write(
  "Q5. Using map(), increase every number in [10, 20, 30] by 10." +
    "<br><br>" +
    "Ans. Please check the code",
);
// Q5 Example
let number = [10, 20, 30];
let final = number.map((num) => {
  return num + 10;
});
console.log(final);

document.write("<br><br>");

// Q6
document.write(
  "Q6. Combine two arrays ['A','B'] and ['C','D'] using spread operator and concat()." +
    "<br><br>" +
    "Ans. Please check the code",
);
// Q6 Example

// Spread Operator

let no1 = ["A", "B"];
let no2 = ["C", "D"];
let combined = [...no1, ...no2];
console.log(combined);
// Concat

let no3 = ["A", "B"];
let no4 = ["C", "D"];
let join = no3.concat(no4);
console.log(join);

document.write("<br><br>");

// Q7

document.write(
  "Q7. Write code to destructure first and last elements of [10, 20, 30, 40]." +
    "<br><br>" +
    "Ans. Please check the code",
);
// Q7 Example

let ar = [10, 20, 30, 40];
let [first, , , last] = ar;
console.log(first);
console.log(last);

document.write("<br><br>");
// Q8

document.write(
  "Q8. Predict output: let arr = [1,2,3]; let copy = arr; copy.push(4); console.log(arr);" +
    "<br><br>" +
    "Ans. Output is  = [1,2,3,4]",
);

document.write("<br><br>");
// Q9

document.write(
  "Q9. Write code to reverse an array and convert it into a string separated by '-'. " +
    "<br><br>" +
    "Ans. Please check the code",
);

// Q9 Example
let city = ["sukkur", "karachi", "lahore", "sialkot"];
console.log(city.reverse().join("-"));

document.write("<br><br>");
// Q10

document.write(
  "Q10. Given let students = ['Ali', 'Ahmed', 'Sara', 'Hina']; • Remove 'Ahmed' • Add 'Zoya' at the start • Print final array " +
    "<br><br>" +
    "Ans. Please check the code",
);

// Q10 Example

let students = ["Ali", "Ahmed", "Sara", "Hina"];

students.splice(1, 1);
students.unshift("Zoya");
console.log(students);
