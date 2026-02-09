// Q1
document.write(
  "Q1. For loop ka syntax likho aur example do. " +
    "<br></br>" +
    "Ans. Please check the code.",
  // for loop syntax
  // for (initialization; condition; increment/decrement) {
  // code to execute
  // }
  //
);
// Q1 Example
for (i=1 ; i<=10 ; i++){
    console.log(i);
}
document.write("<br><br>");
// Q2
document.write(
    "Q2. While loop ka difference for loop se explain karo. "
    + "<br><br>" +
    "Ans. for loop hum tab use karte hain jub hume number of iteration pata ho Aur while jab hume number of iteration ka pehle se pata na ho jab tak condition true tab tak code chalta hai"
)
document.write("<br><br>");
// Q3
document.write(
    "Q3. Do…while loop ka example do jisme kam se kam ek baar print ho. "
    + "<br><br>" +
    "Ans. please check the code"
)
// Q3 example
let num = 10 ;
do {
    console.log(num);
    num++;
}while(num<=5);

document.write("<br><br>");

// Q4
document.write(
    "Q4. ForEach loop ka use array me kaise hota hai? Example do. "
      + "<br><br>" +
    "Ans. Please check the code"
)
// Q4 example
let city = ["karachi" , "Sukkur" , "Lahore"]

city.forEach(
    function(cityname){
        console.log(cityname);
    }
)
document.write("<br><br>");
document.write(
    "Q5.  For…in loop object ke liye kaise use hota hai? Example do."
    + "<br><br>" +
    "Ans. Please check the code"
)
// Q5 example
let data = {
    name : "Tayyab",
    cast : "Memon",
    age : 18,
}
for (let key in data){
    console.log(key + " : " + data[key] );
}
