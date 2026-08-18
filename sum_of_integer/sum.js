let a = 12; //number
let b = 20; // number
let s = "20" // string
let c = a + b; // number
let d = a + s; // string
console.log(c); // 32 number
console.log(d); // "1220" number + string

console.log("Sum of a and b is: " , a+b); // 32 this is add
console.log("Sum of a and b is: " + a+b); // 1220 this is concatination
console.log(a+b+ " is completed"); // 32 first add then concatination becose of left to right evaluation
console.log("1"+1); // 11 string + number = string
console.log(1+"1"); // 11 number + string = string
console.log(1+1+"1"); // 21 first add then concatination becose of left to right evaluation
console.log("1"+1+1); // 111 first concatination then add becose of left to right evaluation
console.log("1" - 1); // 0 string - number = number becose of type coercion of string to number
console.log("1" * 1); // 1 string * number = number becose of type coercion of string to number
console.log("1" / 1);   // 1 string / number = number becose of type coercion of string to number
console.log("1" % 1); // 0 string % number = number becose of type coercion of string to number
