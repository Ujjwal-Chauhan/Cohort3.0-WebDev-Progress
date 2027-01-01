// Basic Syntax..
for(let i = 0; i <= 10; i++){
    let num = i
    console.log(num)
}


// nested loops:
console.log("\n")

for (let i = 0; i<=10; i++){
    console.log(`Outer loop ${i}`)
    for(let j = 0; j<=10; j++){
        console.log(`Inner loop vlaue ${j} & Outer loop ${i}`)
    }
}



// Iterating through Arrays:
console.log("\n")

let myArray = [10,20,22,35]

for(let i = 0; i < myArray.length; i++){
    console.log(myArray[i])
}

// +++++++++ OR ++++++++++++++++
console.log("\n")

for (let i of myArray){
    console.log(i)
}



// Iterating through Objects;

let obj = {
    name : "ujjwal",
    age : 12,
    country : "India"
}


for (let key in obj){
    console.log(key)   // => prints all the keys in the object 
}

console.log("\n")

for (let vlaues in obj){
    console.log(obj[vlaues])    // => prints all the values in the object 
}