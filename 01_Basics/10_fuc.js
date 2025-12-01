

function sayMyName() {
    console.log("P");
    console.log("r");
    console.log("a");
    console.log("c");
    console.log("h");

}

//sayMyName()
//const result = addTwoNumbers(3, 4)

function addTwoNumbers(number1, number2){
    let result = number1 + number2
    return result
}

const result = addTwoNumbers(3, 4)

console.log("Result: ", result );

function loginUserMessage(username){
    if(username == undefined){
        console.log("please enter a username ");
        return
    }

    return `${username} just logged in`
}

console.log(loginUserMessage("Prach"))