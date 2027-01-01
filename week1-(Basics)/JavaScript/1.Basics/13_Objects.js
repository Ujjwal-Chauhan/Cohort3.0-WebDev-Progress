// Constructor Method: (Singleton object)
let newObj = new Object() 
console.log(newObj)


let info = {
    names : {
        user_name : {
            first_name : "Ujjwal",
            second_name : "Chauhan"
        }
    }
}

console.log(info.names.user_name.first_name) // => "Ujjwal" 



// Adding Objects

let obj1 = {1:"a", 2:"b"}
let obj2 = {3:"c", 4:"d"}

// // Method 1
// let main_obj = { obj1, obj2} 
// conosole.log(main_obj)

// // Method 2
// let obj3 = Object.assign({}, obj1, obj2) // => {} = 'Target',  obj1 & obj2 = 'Scources'
// conosole.log(obj3)

// // Method 3
let obj_main = {...obj1,...obj2}  // => spread funciton
console.log(obj_main)



// Methods of Object: 

let other_obj = {
    id : 1234 ,
    name : 'Ujjwal' ,
    email : "ujjwal@google.com"
}

// .keys:  
keys = Object.keys(other_obj)
console.log(keys)       // => Return keys in an array

// .values:
vlaues = Object.values(other_obj)
console.log(vlaues)     // => Return values in an array

//.entries:
entris = Object.entries(other_obj) // => Returns all [keys:value] in an array
console.log(entris)


console.log(other_obj)



