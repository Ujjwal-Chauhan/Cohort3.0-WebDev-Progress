console.log(addone(5))

function addone(num){
    return num + 1
}



addTwo(5)  // => Will not execute (Cannot access 'addTwo' before initialization)
const addTwo = function(num){
    return num + 2
}