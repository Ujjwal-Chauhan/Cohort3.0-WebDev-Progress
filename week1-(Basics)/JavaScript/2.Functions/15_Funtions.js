function greating(name){
    return `Hello ${name}`

    console.log("ujwal")  // => unreacheable code (will not be exicuted after return)
}

console.log(greating("ujjwal"))



function calculateCartPrice(val1, val2, ...num1){   // 'val1' => 200, 'val2' => 400, '...num1' => [500,2000]
    return num1
}

console.log(calculateCartPrice(200, 400, 500, 2000))



function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}

const user = {
    username: "hitesh",
    prices: 199
}

handleObject(user)

handleObject({
    username: "sam",
    price: 399
})



const returnSecondValue = function(getArray) {
    return getArray[1]
}

const myNewArray = [200, 400, 100, 600]

console.log(returnSecondValue(myNewArray));

console.log(returnSecondValue([200, 400, 500, 1000]));

