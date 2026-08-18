let age = 25; // number
let ageString = "25"; // string

let sum1 = age + ageString; // string
let sum2 = age + Number(ageString); // number   

// basicly we are converting string to number using Number() function is called type casting or type conversion
console.log("Sum of age and ageString is: " , sum1);
console.log("Sum of age and ageString after type casting is: " , sum2);
