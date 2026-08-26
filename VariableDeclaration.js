//var is function scope
function exampleVar() {
    if (true) {
        var x = 90;
        //console.log(x)
        //redeclear the same variable
        var x = 1000;
    }
    //accessible outside the block
    console.log(x);
}
exampleVar();
console.log("****************************************");
//let is a blcoked scope
function exampleLet() {
    if (true) {
        var y = 20;
        // let y:number=200.  cannot able to redeclear here
        console.log(y);
    }
    //console.log(y).  ---it will not work if we put of this out of block
}
exampleLet();
console.log("****************************************");
var pi = 3.1444;
console.log(pi);
