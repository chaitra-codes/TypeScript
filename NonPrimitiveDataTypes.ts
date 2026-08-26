//store multiple values or complex values
//we always go with the or stored by reference variables


//1.Arrary
//2.Tuple
//3.object
//4. functions


//Arrary. --Save multiple values under single variable but check point is all teh values should be same dayta types
//always [] and deals with index concept -0

let tools:string[]=["JAVA","Selenium", 'Cypress']

console.log(tools)
console.log(tools[1])

 
//Tuple --fixed number if values with fixed types. --[]

let userDetails:[string, number , boolean ]=["Chai", 30 , true]
console.log(userDetails)
console.log(userDetails[0])
console.log(userDetails[1])


//object--key value pair --always fall wth {}. --no index type here
let employee:{id:number, name1:string, role:string} = { id:9, name1:"chai" , role:"engineer"}
console.log(employee)


let family:{mom:string , dad:string , bro:string} ={ mom:"amma" , dad:"appa" , bro:"tamma"}
console.log(family)
console.log(family.dad)
console.log(family.mom)