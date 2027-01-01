/*
    * Class is a BluePrint for creating Objects. 
        It defines attributes (variable/properites) and methods (functions).

    * Object is an instance of a class.
       Created using the class blueprint.

    * Atributes are kind of variable of a class/object. 
       It store data relevant to the object, like numbers, strings, or other objects.

    * Methods are the function that can be performed in the class  
*/


class Car{
    constructor (company,color,seats){ 
    /*  "Constructor" is a  special method inside the class that is called when you create an instance (an object) of the class. 
          It’s used to initialize the properties of the object.  */

        this.company = company  // "Instance attribute" (Specific to a particular object.)
        this.color = color
        this.seats = seats
    }

    category = "Cars" // "Class attribute" (Shared among all the objects of the class...)

    racing_mode() {   //  "Method" (make the number of seats = 2)
        console.log(this.seats = 2)
    }

    paint(color) {   //  "Method" (changes the color)
        this.color = color
    }
}


const safari = new Car("tata","black",7) // Declaring Object "safari" (class-"cars" instance).

console.log(safari.company)

safari.racing_mode()  // "Method" => seates = 2


safari.paint("white")
console.log(safari.color) // "Methed" => color = white


// ++++++++++++++++++ Pre-Defined Classes +++++++++++++++++++++

// * Date Class:
const date = new Date();
console.log(date.getDate())  


// * Map Class : Creates a 'key & value' pair.
const map = new Map()

map.set("name", "ujjwal");
console.log(map.get('name'))

map.set('age',18)
console.log(map.get('age'))

