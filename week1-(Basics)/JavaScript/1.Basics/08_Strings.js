let name = "Ujjwal"
let age = 17

console.log(`My name is ${name} and my age is ${age}`)


// Declaring String:
let gameName = new String("GTA")
console.log(gameName)



// String Indexing: 
let str = "Hello World"

console.log(str[0]);
console.log(str[2]);



// String Slicing:

let newStr = str.substring(0,7) // substring method does not allow (-)ve indexing.
console.log(newStr)  // => "Hello W"

let newStr2 = str.slice(-9,4)  // slice method allows (-)ve indexing.
console.log(newStr2)  // => "ll"



// String Methods:( Does not change the original string due to string's "stack memory") 

console.log(str.toUpperCase());

console.log(str.length);

console.log(str.charAt(1)); // => Gives the character at the given index

console.log(str.indexOf("e"))


let str2 = "   Ujjwal  "
console.log(str2.trim()) // => Removes the spaces at the Staring and End of the string


let str3 = "Hi-I-am-here"
console.log(str3.split('-')) // => converts string into array elements by a spenfic saperator ('-')
console.log(str3.split(""))  // => converts sting into array of each element(letter) of string


// (Changing the original value of the string:)

let browser = "chrome"
browser = browser.replace("chrome","safari"); // => Changes the original value of the string(browser)
console.log(browser)