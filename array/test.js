// sum of array

// let arr =[10,20,30,40,50]
// let sum = 0
// for(let i =0 ; i<arr.length; i++){
//     sum = sum + arr[i]
// }

// console.log(sum)

// mam element value
// let arr = [25,36,58,85,90,120,2,1]
// let maxnum=arr[0]
// for(let i = 1; i <arr.length;i++){
//     if(maxnum < arr[i]){
//         maxnum= arr[i]
//     }
// }
// console.log(maxnum)

// 2nd max
// let arr = [10,30,40,40,40,40]
// let max= arr[0]
// let secondMax= arr[1]
// for(let i = 0; i < arr.length; i++){
//     if(max <arr[i]){
//         secondMax = max
//         max = arr[i]
//     }
// }

// console.log(secondMax)

// let arr = [0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1];
// let prev = 0;
// let next = 1;
// while (next < arr.length) {
//   let temp;
//   if (arr[next] === 0 && arr[prev] === 1) {
//     temp = arr[prev];
//     arr[prev] = arr[next];
//     arr[next] = temp;
//   } else if (arr[prev] === 0) {
//     prev++;
//   } else {
//     next++;
//   }
// }

// second aproch
// let left = 0;

// for (let right = 0; right < arr.length; right++) {
//   if (arr[right] === 0) {
//     [arr[left], arr[right]] = [arr[right], arr[left]];
//     left++;
//   }
// }

// console.log(arr);
