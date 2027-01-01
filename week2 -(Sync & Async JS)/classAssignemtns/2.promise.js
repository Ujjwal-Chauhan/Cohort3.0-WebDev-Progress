/* 
Q: Write a function that
   1 Reads the contents of a file
   2 Trims the extra space from the left and right
   3 Writes it back to the file
*/

const fs = require("fs")
const path = require("path")


function readFilePromisified(){
   // 1. Reads the contents of a file..
   const filePath = path.join(__dirname, "../a.txt"); 
   return promise = new Promise(function(resolve,reject){
         fs.readFile(filePath, "utf-8", function(err, content) {
            if(err) {
               reject("Error occupied!")
            } else {
               resolve(content)
            }
         })
      })
}


function trimming(content) {     // (content) = resolve(content)
   // 2. Trimming extra spaces..
   let wordsList = content.split(" ");
   wordsList = wordsList.filter((element) => (element !== ""));
   let trimmedData = wordsList.join(" ");
   return (trimmedData)
}  


function overwrite(trimmedData){    // (trimmedData) = return (trimmeData)
   // 3. Writting the trimmedData back to the file.. 
   const filePath = path.join(__dirname, "../a.txt"); 
   return new Promise((resolve, reject) => {
      fs.writeFile(filePath,trimmedData,function(err){
         if (err){
          reject(err)
         }
         else{
            console.log("file succesfully overwritten")
         } 
      });
   })
   
}


readFilePromisified()
.then(trimming)   // .then takes callback function as an argument
.then(overwrite)  
.catch((err) => {    // err = reject("Error:",err)
   console.log(err)
})



// +++++++++++++++++++++ Async-await method ++++++++++++++++++++++


async function solve() {
   try{
      const response = await readFilePromisified()
      const data = trimming(response)
      await overwrite(data)
      
      console.log("File Succesfully overwirtten ")
   } catch(err) {
      console.log(err)
   }
}

// solve()