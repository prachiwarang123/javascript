



//IIFE = Immediately Invoked Function Expression 

(function chai(){
    console.log(`DB CONNECTED`);
})();
//to remove the pollution of global scope, n also the variables and the declarations that causes pollution so to remove such type of pollution i have use iif



( () => {
    console.log(`DB CONNECTED`);
} )();

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
})('Prachi')

