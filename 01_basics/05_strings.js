const name="Ananya"
const repoCount=13

// console.log(name+repoCount+" Value")
 console.log(`Hello my name is ${name} and my repo count is ${repoCount}`)


 const gameName= new String('ananya-aj-2703')

 console.log(gameName[0])
 console.log(gameName.__proto__)

console.log(gameName.length)
console.log(gameName.toUpperCase())
console.log(gameName.charAt(6))
console.log(gameName.indexOf('j'))

const newString=gameName.substring(0,6) //can't five negative values
console.log(newString)

const anotherString=gameName.slice(-8,4) //can give negative values
console.log(anotherString)

const newStringOne="   ananya   "
console.log(newStringOne)
console.log(newStringOne.trim())

const url="https://ananya.com/ananya%20jain"
console.log(url.replace('%20','-'))

console.log(url.includes('ananya'))

console.log(gameName.split('-'))



