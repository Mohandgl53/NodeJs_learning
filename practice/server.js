console.log("Hello guys");

// In JavaScript "windows" is used
// But in NodeJs envirnment "global" is used
console.log(global);

// working with os import
const os = require("os")

console.log(os.type());
console.log(os.version());
console.log(os.homedir());

console.log(__dirname);
console.log(__filename);

// working with path import
const path = require('path');

console.log("-----");
console.log(path.dirname(__filename))
console.log(path.basename(__filename))
console.log(path.extname(__filename))
console.log(path.parse(__filename))

//  Working with other file
// const math = require('./math') //importing using the require function.

// console.log(math.add(3,5))
// console.log(math.subtract(3,5))
// console.log(math.multiply(3,5))
// console.log(math.divide(3,5))
        // or 
const {add, subtract, multiply, divide} = require('./math');

console.log(add(5,6));
console.log(subtract(5,6))
console.log(multiply(5,6))
console.log(divide(5,6))

//used when "exports." in use for each function
const {x} = require('./math')
console.log(x(3,4))