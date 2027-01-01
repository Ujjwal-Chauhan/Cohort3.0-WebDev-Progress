console.log("3"< 2)  // "3"(string) is converted into 3(number)

console.log(null >= 0) // (In >, <, >=, <= null is converted into 0) => true
console.log(null == 0) // (In == null is converted into undifined) => false


// (===) - Strict Check => (It also checks the datatype on both side)