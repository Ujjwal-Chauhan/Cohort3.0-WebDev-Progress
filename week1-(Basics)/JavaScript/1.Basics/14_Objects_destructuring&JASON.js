const course = {
    name : "JavaScript",
    cost : 1500
}

const {cost} = course // extracting the 'cost' property from object 'course' & assigning it to a new constant variable named "cost".
console.log(cost)   // don't need to use "course.cost"
 

const {cost : price } = course // Renaming (the value of the 'cost' property will be assigned to a new variable named "price".
console.log(price)



// +++++++++++++++++++ JASON ++++++++++++++++++++

/*
.json: 
{
    "name" : "Ujjwal"
    "courseName" : "Cohort_3.0" 
    "mail" : "ujjwals@mail.com"
}  
*/


