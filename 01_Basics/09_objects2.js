



const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Prach"

//console.log(tinderUser);

const regularUser = {
    email : "some@google.com",
    fullname : {
        userfullname : {
            frstname : "Prach",
            lastname : "Warang",
        }
    }
}

//console.log(regularUser.fullname);
//console.log(regularUser.fullname.userfullname.frstname);

const obj1 = {1 : "a", 2 : "b"}
const obj2 = {3 : "a", 4 : "b"}

const obj3 = Object.assign(obj1,  obj2)
console.log(obj3);