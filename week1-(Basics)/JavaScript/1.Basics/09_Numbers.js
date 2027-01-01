// Declaring a Number:
let num = new Number(100)
console.log(num)


// Getting values in decimals 
console.log(num.toFixed(2)) 


let num3 = 90000000
console.log(num3.toLocaleString())          // US system 
console.log(num3.toLocaleString('en-IN'))   // Indian system



// +++++++++++++++++++++++ MATHS ++++++++++++++++++++++++++


// console.log(Math);

console.log(Math.abs(-4)); // => Makes the input number (+)ve


// Rounding off Numbers:
console.log(Math.round(4.6)); 
console.log(Math.ceil(4.2));  // => 5
console.log(Math.floor(4.9)); // => 4


// Maximum and Minimum values:
console.log(Math.min(4, 3, 6, 8));
console.log(Math.max(4, 3, 6, 8));


// Random Function:
console.log(Math.random());  // value is always b/w 0 & 1 
console.log((Math.random()*10)); // decimal place shift by 1 to right (multiplying by 10)
console.log((Math.random()*10) + 1); // (+1) ensures it does not comes 0 (range 1 to 10)
console.log(Math.round(Math.random()*10)+ 1)


// Range (IMPORTANT.....)
const min = 10
const max = 30

console.log(Math.floor(Math.random() * (max - min + 1) + min))
// (max - min) => range
// (+min) ensures that random value is always greater than min vlaue