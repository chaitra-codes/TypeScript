//class is a blueprint of an object
var Person = /** @class */ (function () {
    function Person() {
        this.name = "";
        this.age = 0;
    }
    return Person;
}());
var person1 = new Person();
person1.name = "Chai";
person1.age = 30;
console.log(person1.name);
console.log(person1.age);
