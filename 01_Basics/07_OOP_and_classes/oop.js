const user = {
    username: "prachi",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
        //console.log("Got user details from database");
        //console.log(`Username: ${this.username}`);           `
        console.log(this);
        
    }
}

console.log(user.username);
console.log(user.getUserDetails());


//const promiseOne = new Promise()
//const date = new Date()

function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`welcome ${this.username}`); 
        
    }

    return this
}

const userOne = new User("prachi", 12, true)
const userTwo = new User("aaku", 11, false)
console.log(userOne.constructor);
//console.log(userTwo);

