//if statement

let age:number =10
if(age>=18)
{
    console.log(age, " is a major age")
}
else{
    console.log(age, " is a minor age")
}


//////////////////// if else if --multiple condition

let marks:number=343

if(marks>=90 && marks<=100)
{
    console.log("Merit marks")
}
else if(marks>35 && marks<=89)
{
     console.log("good marks")
}
else if(marks>=0 && marks<=35)
    console.log("just pass")
else
{
    console.log("invalid marks")
}








//tsc IfStatement.ts
//node IfStatement.js