


const myArr = [0, 1, 2, 3, 4, 5,]

const myArr2 = new Array(1, 2, 3, 4,)

console.log(myArr[1]);

// Array Methods

myArr.push(6)
myArr.pop()
console.log(myArr);

myArr.
unshift(9)
myArr.shift()
console.log(myArr);

console.log("A ", myArr );

const myn1 = myArr.slice(1, 3)

console.log(myn1);
console.log("B ", myArr);

const myn2 = myArr.splice(1, 3)
console.log("C ", myArr);
console.log(myn2);

const another_array = [1, 2, 3,[4, 5, 6], 7, [6, 7,[4, 5]]]

const real_another_array = another_array.flat(Infinity)
console.log(real_another_array);

console.log(Array.isArray("Prachi"))
console.log(Array.from("Prach"))

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));

