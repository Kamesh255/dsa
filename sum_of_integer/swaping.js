let a = 10
let b = 20 
console.log("Before swapping a =" , a , " and b =" , b);
// step 1: using third variable
let c = a // 10
a = b // 20
b = c // 10
console.log("After swapping a =" , a , " and b =" , b);

// step 2: without using third variable
a= a+b // 10+20 = 30
b= a-b // 30-20 = 10
a= a-b // 30-10 = 20
console.log("After swapping a =" , a , " and b =" , b); // After swapping a = 20 and b = 10

// step 3: using destructuring assignment
[a,b] = [b,a] // destructuring assignment
console.log("After swapping a =" , a , " and b =" , b); // After swapping a = 10 and b = 20