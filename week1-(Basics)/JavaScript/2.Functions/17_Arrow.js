// "This" method:  ("this" is used in object methods(function), where "this" refers to the 'object' that the method(function) is attached to.)

let website = {
    name : "Ujjwal",
    price : 1599,
    welcome : function(){
        console.log(this) // "this" => all the entries in the object(website) 
        console.log(`${this.name}, welcome to the site`) 
    }  
}

website.welcome()


let web = function(){
    let userName = "Ujwal"
    console.log(this.userName)  // => "undifined" (It is not a method(function) of an object, "scope - Global")
}

web()


// Arrow Funiton: (Declaring function without the keyword "function",)
const add_numbers = (num1,num2) => {
    return num1+num2
}

console.log(add_numbers(13,15))


// Implicite Return: (Function without "return" keyworkd.)
const add_number = (num1,num2) => (num1+num2)
console.log(add_number(13,15))

const getUsers = (user1,user2) => ({username1: user1, username2: user2 } )
console.log(getUsers("ujjwal", "hitest"))

