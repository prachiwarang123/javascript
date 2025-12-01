const promiseOne = new Promise(function(resolve, reject){
    //do any task
    //DB calls, cryptography, network
    setTimeout(function(){
        console.log('Async task iscomplete');
        resolve()
    }, 1000)
})

promiseOne.then(function(){
    console.log("Promise Consumed");
    
})
new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async Task 2");
        resolve()
    }, 1000)
}).then(function(){
    console.log("Async 2 resolved");
    
})

const promiseThree = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username:"prachi", email: "warangprachi3@gmail.com"})
    }, 1000)
})

promiseThree.then(function(user){
    console.log(user);
})

const promiseFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = false
        if(!error){
            resolve({username:"prachi", password: "2203"})
        }else {
            reject('ERROR: Somenthing went wrong')
        }
    }, 1000)
})

promiseFour
.then((user) => {
    console.log(user);
    return user.username
    
})
.then((username) => {//return value will be function
    console.log(username);
})
.catch(function(error){
    console.log(error);
    
})
.finally(() => console.log("The Promise is either resolved or rejected"));


const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
      let error = true
       if(!error){
          resolve({username: "javascript", password: "12345"})
        }else {
          reject('ERROR: Something went wrong')
        }
    }, 1000)

})

async function consumePromiseFive(){
  try{
    const response = await promiseFive
    console.log(response);
  }catch (error) {
    console.log(error);
    
  }
}

consumePromiseFive()

async function getAllUsers(){
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        console.log(response);
        
        //const data = await response.json()
        console.log(data);
        
    }catch(error){
        console.log("E: ", error );
        
    }
}



getAllUsers()

fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
    return response.json()

})
.then((data) => {
    console.log(data);
    
})
.catch((error) => console.log(error));
