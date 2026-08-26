//store multiple values or complex values
//we always go with the or stored by reference variables
//1.Arrary
//2.Tuple
//3.object
//4. functions
//Arrary. --Save multiple values under single variable but check point is all teh values should be same dayta types
//always [] and deals with index concept -0
var tools = ["JAVA", "Selenium", 'Cypress'];
console.log(tools);
console.log(tools[1]);
//Tuple --fixed number if values with fixed types. --[]
var userDetails = ["Chai", 30, true];
console.log(userDetails);
console.log(userDetails[0]);
console.log(userDetails[1]);
//object--key value pair --always fall wth {}. --no index type here
var employee = { id: 9, name1: "chai", role: "engineer" };
console.log(employee);
var family = { mom: "amma", dad: "appa", bro: "tamma" };
console.log(family);
console.log(family.dad);
console.log(family.mom);
