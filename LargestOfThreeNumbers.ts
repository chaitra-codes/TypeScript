//2.  Write a function to find the largest of three numbers. 

function largestNum(num1:number, num2:number, num3:number):number
{
if(num1>=num2 && num1>=num3)
{
    return num1
}
else if (num2>=num3 && num2>=num1)
{
    return num2
}
else{
    return num3

}

}
let result:number=largestNum(10,50,50)
console.log(result)

////////////////
console.log("**********************")

function largest(a:number, b:number, c:number):void{

    if(a>=b && a>=c)
    {
        console.log(a , " is largest-a")
    }
    else if(b>=a && b>=c)
    {
        console.log(b , " is largest-b")
    }
    else {
        console.log("c is largest-c")
    }
}

largest(100, 100 , 100)
