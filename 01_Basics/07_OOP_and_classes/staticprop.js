class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`Username: ${this.username}`);
    }

   static createId(){
        return'2203'
    }

}

const prachi = new User("prachi")
//console.log(prachi.createId())

class Teacher extends User {
    constructor(username, email){
        super(username)
        this.email = email
    }
}

const iphone = new Teacher("iphone", "i@google.com", "2203")
iphone.logMe();
console.log(iphone.createId());

