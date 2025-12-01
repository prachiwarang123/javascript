// let myName = "Prachi    "

// console.log(myName.trueLength);
 
let myHeros = ["thor", "spiderman"]


let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getspiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
    }
}

Object.prototype.prachi = function(){
    console.log(`prachi is present in all objects`);
    

}

Array.prototype.heyPrachi = function(){
    console.log(`Prachi says hello`);
    
}

//heroPower.prachi()
myHeros.prachi()
myHeros.heyPrachi()
//heroPower.heyPrachi()

// inheritance

const User = {
    name: "Prachi",
    email: "prachi@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    _proto_: TeachingSupport
}

Teacher._proto_ = User

//modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)

let anotherUsername = "Prachiwarang"

String.prototype.trueLength = function(){
    console.log(`${this}`);
    //console.log(`${this.name}`);
    console.log(`True length is: ${this.trim().length}`);
}

anotherUsername.trueLength()
"prachi".trueLength()
"Akanksha".trueLength()
