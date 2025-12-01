function SetUsername(username){
    //complex DB calls
    this.username = username
}

function createUser(username, email, password){
    SetUsername.call(this, username)
    
    this.email = email
    this.password = password
}

const prachi = new createUser("Prachi", "prachi@gmail.com", "2203")
console.log(prachi);
