let score = "3"
let score_1 = "33abc"
let score_2 = null

// Convestion in to Number
let type_score = Number(score)
let type_score1 = Number(score_1)
let type_score2 = Number(score_2)

console.table([type_score,type_score1,type_score2])


//  "33" => 33
//  "33abc" => NaN
//  true => 1; false => 0
//  null  => 0



let isLoggedIn = "Ujjwal"
let value = null

// Convetion into Boolean
let booleanIsLoggedIn = Boolean(isLoggedIn)
let type_value = Boolean(value)

console.log(booleanIsLoggedIn);
console.log(type_value)


//  1 => true;  0 => false
//  "" => false;  "Ujjwal" => true 
//  null => false

