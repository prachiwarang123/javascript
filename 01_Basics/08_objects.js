


const mysym = Symbol("r1")
const JsUser = {
    name : "Prach",
    age : 20,
    [mysym] : "myr1",
    location : "Maharashtra",
    email : "prach@google.com",
    isLoggedIn : false
    
}

console.log(JsUser.email);
console.log(JsUser["email"]);

console.log(JsUser[mysym]);

JsUser.email = "prachwarang@google.com"
//Object.freeze(JsUser)
JsUser.email = "prachwarang5@google.com"
console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello Js User");
}
JsUser.greetingTwo = function(){
    console.log(`Hello Js User, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());