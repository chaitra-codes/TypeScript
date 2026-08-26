//local scope--access within function

function localScope():void{

    let x:string="local scope"
    console.log(x)
}

//console.log(x) ----cannot able to access 
localScope()


console.log("****************")

let y:string="Globle Scope"

function globleScope():void{

    console.log(y)
}
console.log(y)      //we can declear outside the function
globleScope()
