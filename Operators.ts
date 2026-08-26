//declear the variables

let num1:number=10;
let num2:number=20;
let num3:number=30;

//Arthimatic Operators
console.log(num1+num2)     //30
console.log(num3-num1)     //20
console.log(num1*num2)     //200
console.log(num3/num1)     //3--Qotient
console.log(10%9)     //1 --Remainder
console.log(9/10)

//2.comparsion or relational operator. < > <= >= != ==. --output will be always boolean

let num4:number =30;
let num5:number =60;
let num6:number =30;

console.log(num4==num6)    //true
console.log(num4!=num5)    //true
console.log(num5>=num4)    //true
console.log(num4<=num5)    //true

console.log(num4>=num5)    //false
console.log(num4==num5)    //false
console.log(num4!=num6)    //false

//3.Logical Operators. -- && ,|| , !
//Logical AND 
console.log(num4==num6 && num4!=num5)      //true
console.log(num4!=num5 && num4>=num5)      //false

//Logical OR
console.log(num4<=num5 || num4>=num5)  //true
console.log(num4!=num6 || num4!=num6)   //false

console.log("**************")


//Logical not
let isTrue:boolean=true
console.log(isTrue)
console.log(!isTrue)


//4th is Assignment Operator ---Not useful in automation 

let a:number=10
let b:number=5

//a+=b = a=a+b or a-=b -> a=a-b

//console.log(a-=b)   --Getting wrong output so commented this
console.log(a+=b)   
////better use diff variable name like u and o becz u have used a and b 
//it might not work so 

let u:number=2
let o:number=1
console.log(u-=o)
console.log(u+=o)















//tsc Operators.ts 