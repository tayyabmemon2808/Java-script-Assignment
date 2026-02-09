// Q1
document.write(
    "Q1. Write a nested if else to assign grades: • Marks ≥ 80 → A • 60–79 → B • 50–59 → C • <50 → Fail"
    + "<br><br>" +
    "Ans. Please check the code"
)

// Q1 Example
let marks = 80;
if(marks >= 50) {
    if(marks >= 80  ){
        console.log("A grade");
    }
    else if(marks >=60){
              console.log("B grade");
  
    }
    else {
        console.log("C grade");
    }
    
}
else{
    console.log("Fail")
}

document.write("<br><br>");
// Q3
document.write(
    "Q3 Rewrite the nested if else from Q11 using switch (true). "
    + "<br><br>" +
    "Please check the code"
)  

// Q3 Example

let mark = 80;

switch(true) {
    case (mark >= 80):
        console.log("A grade");
        break;

    case (mark >= 60):
        console.log("B grade");
        break;

    case (mark >= 50):
        console.log("C grade");
        break;

    default:
        console.log("Fail");
}

document.write("<br><br>");

// Q4 Example 

document.write(
    "Q4 Predict output: let x = 10; if(x > 5){ if(x < 15){ console.log('Inside'); } else { console.log('Outside'); } } "
    + "<br><br>" +
    "Ans. output is inside"
)  
document.write("<br><br>");

// Q5

document.write(
    "Q5 Write a switch case that outputs day type: • Monday–Friday → Weekday • Saturday–Sunday → Weekend  "
    + "<br><br>" +
    "Please check the code"
)  

// Q5 Example

let day = "sunday";

switch (day) {
  case "monday":
    console.log("Weekday");
    break;

  case "tuesday":
    console.log("Weekday");
    break;

  case "wednesday":
    console.log("Weekday");
    break;

  case "thursday":
    console.log("Weekday");
    break;

  case "friday":
    console.log("Weekday");
    break;

  case "saturday":
    console.log("Weekend");
    break;

  case "sunday":
    console.log("Weekend");
    break;

  default:
    console.log("Invalid day");
}
