//Class Intance

class student{
    //data
    fname : string = ''
    age : number = 0

    //method
    showInfo(){
        console.log(`Hi....${this.fname}`)
        console.log(`Your age ..${this.age}`)
    }
}

let ob1 = new student()
let ob2 = new student()

ob1.fname= 'Sombat'
ob2.age = 20
ob1.showInfo()