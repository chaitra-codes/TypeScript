//var is function scope

function exampleVar():void{

    if(true)
    {
        var x:number =90
        //console.log(x)

        //redeclear the same variable

        var x:number =1000
    }
    //accessible outside the block
    console.log(x)
}

exampleVar()

console.log("****************************************")
//let is a blcoked scope

function exampleLet():void{

    if(true)
    {
        let y:number=20

        // let y:number=200.  cannot able to redeclear here
        console.log(y)
    }
    //console.log(y).  ---it will not work if we put of this out of block
}

exampleLet()

console.log("****************************************")

//Constant
const pi:number =3.1444
console.log(pi)
//const pi:number =3.1444. --cannot declear
