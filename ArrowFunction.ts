/*
function addition(num1:number, num2:number):number
{
    let result:number=num1+num2
    return result
}

let sum:number=addition(5, 5)
console.log(sum)

*/

const greetUser = (name:string):void =>     //use let or const
{
    console.log(name)
}

greetUser("chai")


let add=(num4:number , num5:number):number =>
{
    let addition:number=num4+num5
    return addition              //return num4+num5
}

let totalOfSum=add(7, 7)
console.log(totalOfSum)