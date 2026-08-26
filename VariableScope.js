//local scope--access within function
function localScope() {
    var x = "local scope";
    console.log(x);
}
//console.log(x) ----cannot able to access 
localScope();
console.log("****************");
var y = "Globle Scope";
function globleScope() {
    console.log(y);
}
console.log(y);
globleScope();
