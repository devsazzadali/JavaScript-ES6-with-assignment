// ✅ Practice Assignment:
// একটা Student class বানাও যেখানে name, id, এবং course থাকবে।
class Student {
    constructor(name, id, course){
        this.name = name;
        this.id = id;
        this.course = course;
    }
    //  একটি method দিয়ে info print করো।
    infoPrin(){
        console.log(`Name is ${this.name}, Is Id: ${this.id}, It has Course : ${this.course}`)
    };
};



const Mehedi = new Student('Mehedi', 73585, 'March to Marketing in Tiktok');


Mehedi.infoPrin();



class Employee{
    constructor(name){
        this.name = name;
    }

    need(){
        console.log(`${this.name} He is a Employee`)
    }
}




class Manager extends Employee{
    need(){
        console.log(` ${this.name} He is a Manager`)
    }
};


const mehedi = new Manager('Mehedi');

mehedi.need();

