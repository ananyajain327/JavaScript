//array

const myArray=[0,1,2,3,4,5]        //not necessary to be same type of elements
const myHeros=["Shaktiman","naagraj"]

const myArr2= new Array(1,2,3,4)

// console.log(myArray[0])

//array methods

// myArray.push(6)
// myArray.push(7)
// myArray.pop()

// myArray.unshift(9) //inserts at start
// myArray.shift()  //removes the first

// console.log(myArray.includes(9))
// console.log(myArray.indexOf(4))

// const newArr=myArray.join()

// console.log(myArray)

// console.log(newArr)

//slice , splice

console.log("A",myArray);

const myn1=myArray.slice(1,3) //include 1 but not 3

console.log(myn1)

console.log("B",myArray)

const myn2=myArray.splice(1,3) //manipulates the original array and removes the splice part for original one
console.log("C", myArray)
console.log(myn2)