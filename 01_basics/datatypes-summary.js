//primitive
//7 types: String, Number, Boolean, null, undefined, Symbol, BigInt

const score=100;
const scoreValue=100.3

const isLoggedIn=false
const outsideTemp=null
let userEmail;

const id=Symbol('123')
const anotherId=Symbol('123')

console.log(id===anotherId)

const bigNumber=234342342327567573264793n



//Reference(Non-primitive)
//array, objects, functions

const heros=["shaktiman", "naagraj","doga"]//array
//object
let myObj={
    name: "Ananya",
    age: 22,
}
//function
const myFunction=function(){
    console.log("Hello world")
}

console.log(typeof bigNumber)
