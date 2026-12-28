
//OBJECT ORIENTED PROGRAMMING 

/**
 * In Javascript , Object is collection of {key : value} pair.
 *  Where each key is associated with values.
 * (Which could be a String, Number, Boolean, Array, function, even another Object).
 */


let obj = {
    name : "tej" ,
    age : 24 , 
    course : false ,
    
    abc : function (){
        console.log('Hello World!')
    } ,

    xyz : { company : 'TechM' , empId : 786 }
}


console.log(obj)

//DOT NOTATION
obj.abc()


//BRACE NOTATION
console.log(obj['age'])


//CHAINING 
console.log(obj.xyz.company)


//ADD
obj.arr = [101, "playwright" , false]
console.log(obj)


//Update
obj.name = "Rakesh"
console.log(obj)


//Delete
delete obj.course
console.log(obj)




/**
 * In JS, OOP has 4 main pillars:
 * Object Oriented Programming System/Structure

 1.Encapsulation
      - Wrapping data + methods together inside a class.

 2.Inheritance
      - One class inherits properties & methods from another.

 3.Polymorphism
      - Same method name, different behavior.
      1. Method OverLoading - not possible 
      2. Method OverRiding 

 4.Abstraction
      - Hide internal/Code logic implementation.    


1.  Class is a Blue print / Template for properties and Methods.
 * ClassName - PascalCase
 * methodName, propertyName - camelCase
 
2.  Constructor
      - A constructor is a special function used to create and initialize objects.

 * This is a Keyword. Use to represent current class objects.
 * Static is a keyword. Use to store unique values.
 * Static variable, Methods. We can access using only class name, 
    without creating an Object.
 * 
 * Extends is a keyword. Use to access Parent into Child.
 * Super is a keyword. Use to access from parent objects into child class.
*/




//1 ENCAPS

class UserA {

    constructor(name){
        this.name = name
        this.course = "Playwright"
    }

    login(){
        console.log(`Hi ! ${this.name} Welcome`)
    }

    selectedCourse(){
        console.log('Your selected course is :' , this.course)
    }

}


let p1 = new UserA("Rakesh")
p1.login()
p1.selectedCourse()


let p2 = new UserA("Dhanush")
p2.login()
p2.selectedCourse()




//INHERIT
class UserB extends UserA{

    constructor(name) { 
        super(name)
    }

    payment(fees){   //local parameter
        console.log('Your Course fees is :' , fees)
    }

    logout(){
        console.log("Thank you for visit! ", this.name)  
    }

}


let p3 = new UserB("Faruk")

p3.login()
p3.selectedCourse()
p3.payment(50000)
p3.logout()



//METHOD OVERRIDE

class UserC extends UserB{

    payment(){
        console.log("Choose payment method : ")
    }
}

let p4 = new UserC()
p4.payment()


p3.payment(123)






//TYPE CONVERTION

//Number to String

let a = 100
let b = String(a)

console.log( a, typeof a )
console.log( b, typeof b )


//String to Number => Not A Number

let c = "qwer45ty"
let d = Number(c)

console.log( c, typeof c)
console.log( d, typeof d)


//Number to Boolean => Null, Undefined, 0 - False

let e 
let f = Boolean(e)

console.log( e, typeof e )
console.log( f, typeof f )



//HOISTING
// console.log(z)
// let z = 10



//DESTRUCTURE
//BASIC
var abc = [10, 20, 30]

var [x, y, z] = abc

console.log(x)
console.log(y)
console.log(z)


//SKIP
var abc = [100, 200, 300, 400, 500, 600]

var [x, , z, g, , i] = abc

console.log(x)
console.log(z)
console.log([x, , z, g, , i])


//REST
var abc = [101, 202, 303, 404, 505, 606]

var [x, y, z, ...s] = abc

console.log(x)
console.log(y)

console.log(s)

//SPREAD
console.log(...s)



//SWAP
var v = 101
var u = "javascript";   //must use semi-colon

[v, u] = [u, v]

console.log(v)
console.log(u)































