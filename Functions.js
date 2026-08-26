//Functions with return values/type
//Function which will not return value:void function
//function(Keyword) nameOfFunction(parameter:datatye):void{}
function greet(name) {
    console.log("My name is", name);
}
greet("chai"); //program will start from here
greet("chaia");
greet("chaitra");
//Additon of 2 number
function addition(num1, num2) {
    var result = num1 + num2;
    return result;
}
var sum = addition(5, 5);
console.log(sum);
function multiplication(number1, number2) {
    var total = number1 * number2;
    return total;
}
var finalCal = multiplication(5, 5);
console.log(finalCal);
