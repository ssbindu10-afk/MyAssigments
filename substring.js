let clientName= "Jiostar"
const sub1=clientName.substring(0,2) // output is Ji
console.log(sub1)
const sub2=clientName.substring(0,3) 
console.log(sub2) // output is Jio
//swapping the values of start and end index from above example//
const sub3=clientName.substring(2,0)
console.log(sub3) // output is Ji
const sub4=clientName.substring(3,0)
console.log(sub4) // output is Jio
//Negative values example
const sub5=clientName.substring(7,-5)
console.log(sub5) // output is Jiostar
const sub6=clientName.substring(-5,7)
console.log(sub6) // output is Jiostar
const sub7=clientName.substring(-5,-2)
console.log(sub7) // output is Jiostar // Negative values are treated as 0 in substring method







