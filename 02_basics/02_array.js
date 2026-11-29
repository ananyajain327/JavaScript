const marvelHeros=["thor","ironman","spiderman"]
const dc=["superman","flash","batman"]

// marvelHeros.push(dc)

// console.log(marvelHeros)

// const allHeros=marvelHeros.concat(dc)
// console.log(allHeros)

//spread operator
const allnew =[...marvelHeros,...dc]    
console.log(allnew)      

const anotherArr=[1,2,3,[4,5,6],7,[6,7,[4,5]]]

const real=anotherArr.flat(Infinity)
console.log(real)


console.log(Array.isArray("Ananya"))
console.log(Array.from("Ananya"))

console.log(Array.from({name:"Ananya"}))   //interesting(returns empty array)

let score1=100
let score2=200
let score3=300

console.log(Array.of(score1,score2,score3))