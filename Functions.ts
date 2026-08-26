//Functions with return values/type
//Function which will not return value:void function

//function(Keyword) nameOfFunction(parameter:datatye):void{}

function greet(name:string):void
{
    console.log("My name is" ,name)
}

greet("chai")          //program will start from here
greet("chaia")
greet("chaitra")


//Additon of 2 number

function addition(num1:number, num2:number):number
{
    let result:number=num1+num2
    return result
}

let sum:number=addition(5, 5)
console.log(sum)



function multiplication(number1:number, number2:number):number{

    let total:number=number1*number2
    return total
}

let finalCal=multiplication(5, 5)
console.log(finalCal)