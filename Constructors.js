//class is a blueprint of an object
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    return Person;
}());
var person1 = new Person("chai", 30); //parameterised constructor
console.log(person1.name);
console.log(person1.age);
