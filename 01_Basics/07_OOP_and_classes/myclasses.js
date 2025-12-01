//ES6

class User {
    constructor(username, email, password){
        this.username = username;
        this.email = email;
        this.password = password;
    }

    encryptPassword(){
        return `${this.password}abc`
    }
    changeUsername(){
        return `${this.username.toUpperCase()}`
    }
}

const prachi = new User("Prachi", "prachi@gmail.com", "2203")

console.log(prachi.encryptPassword());
console.log(prachi.changeUsername());

//behind the scene

function newUser(username, email, password){
    this.username = username;
    this.email = email;
    this.password = password
}

newUser.prototype.encryptPassword = function(){
    return `${this.password}abc`
}

newUser.prototype.changeUsername = function(){
        return `${this.username.toUpperCase()}`
    }

const warang = new newUser("Prachi", "prachi@gmail.com", "2203")

console.log(warang.encryptPassword());
console.log(warang.changeUsername());

