//class is a blueprint of an object

class Person{

    name:string
    age:number

    constructor(name:string, age:number)
    {
        this.name=name
        this.age=age
    }

}


let person1=new Person("chai" , 30)       //parameterised constructor


console.log(person1.name)
console.log(person1.age)