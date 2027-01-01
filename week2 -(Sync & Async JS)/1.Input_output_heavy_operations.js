const fs = require("fs") // "fs" => File System (External Library)


// +++++++++++++++++++ Synchronous Code +++++++++++++++++

const content = fs.readFileSync(`${__dirname}/a.txt`, "utf-8")  // "uft-8" => represent/encode the data in the file(a.txt) in letters
console.log(content)

console.log("\n")


// ++++++++++++++++++++++++ "Funtional Arguments" +++++++++++++++++++++++
//  =>  Any function passed as an argument in another function.

function sum(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function doOperation(a, b, op) { 
  return op(a, b)
}

console.log(doOperation(1, 2, sum))  // => sum : Functional Argument


console.log("\n")



// ++++++++++++++++++ Asynchronous Code & CallBacks +++++++++++++++++++++

function print(err, content){
    if (err){       // 'err' stores error (if is there!)
      console.log(err)
    }
    else{          // 'content' stores the data of the file(a.txt)
      console.log(content)
    }
}

fs.readFile(`${__dirname}/a.txt`, "utf-8", print)  // "Print" (CallBack Function) is exituted after the data is fully readed from the files.
fs.readFile(`${__dirname}/b.txt`, "utf-8", print) 
// The data in the file(a.txt) is stored in the parameter "content" by (readFile) Funtion.

console.log("Done!")  // => "Done!" is logged first due to the async nature of "fs.readfile"-function



// ++++++++++++++++++++++ CallBack Function ++++++++++++++++++++++
/* 
  A "function signature" that is passed as an argument in another function - (to be executed later, usually after an operation completes.)
    > Example: "print" (above) 
*/


