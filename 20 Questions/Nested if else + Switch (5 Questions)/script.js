// Q1
document.write(
    "Q1. Nested if else ka example do jisme age check ho aur message return ho. "
    + "<br><br>" +
    "Ans. Please Check the code"
)
// Q1 Example
let age = 25;

if (age < 13) {
  console.log("You are a child.");
} else {
  if (age <= 20) {
    console.log("You are a teenager.");
  } else {
    console.log("You are an adult.");
  }
}
document.write("<br><br>");
// Q2
document.write(
    "Q2. switch case ka example do jisme day ka name print ho.  "
    + "<br><br>" +
    "Ans. Please Check the code"
)
// Q2 example
let day = 3;

switch(day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid day");

}
document.write("<br><br>");
//Q3
document.write(
    "Q3. If else aur switch ka difference explain karo 2 points me."
    + "<br><br>" +
    "Ans. if else = multiple condition check kar sakta hai , Complex logic ke liye best hai aur switch case = Jab single variable ke multiple values ko compare karna ho tab best ,same value ki basis par check karta hai ."
)
document.write("<br><br>");
// Q4 
document.write(
    "Q4. Nested if else + loop ka example do jisme array traverse karke even numbers print ho. "
    + "<br><br>" + 
    "Ans. please check the code"
)
// Q4 Example

let arr = [1,2,3,4,5,6,7,8,9,10]
for (let i = 0 ; i <arr.length ; i++){
    if(arr[i] % 2 ===0 ){
        console.log(arr[i] + " is a even number");
    } 
    else{
        if(arr[i] % 3 === 0){
            console.log(arr[i] + " is odd  number and divisible by 3" );
        }
        else{
            console.log(arr[i] + " is a odd number ");
        }
    }
}
document.write("<br><br>");

// Q5

document.write(
    "Q5. Switch case me default ka role explain karo. "
        + "<br><br>" + 
    "Ans. Default case tab run hota hai jab koi bhi case match na ho"
)