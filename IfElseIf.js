/*The program takes an age as input.

If age < 13 → display "Child"

Else if age < 18 → display "Teenager"

Else if age < 60 → display "Adult"

Otherwise → display "Senior"

Only one category should be shown in the output. Apply boundary conditions. */
var age = 13;
if (age < 13 && age >= 0) {
    console.log("CHILD");
}
else if (age < 18) {
    console.log("TEENAGER");
}
else if (age < 60) {
    console.log("ADULT");
}
else {
    console.log("SENIOR");
}
