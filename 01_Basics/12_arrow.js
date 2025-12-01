





const user = {
    username: "prach",
    cost: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to webste`);
        //console.log(this);

    }

}
// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

//console.log(this);

 const prach = () => {
    let username = "prachi"
    console.log(this);
 }

 prach() //empty

// const addTwo = (num1 , num2) => {
//     return num1 + num2 
// }
//const addTwo = (num1 , num2) =>  num1 + num2 


//console.log(addTwo(3,4))

//{} = return has to be write
//() = no nooed of return

const addThree = (num1, num2) => ({username: "prachi"})
console.log(addThree(3,4))

