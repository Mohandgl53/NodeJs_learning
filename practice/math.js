// exporting the functions to other files
exports.add = (a,b) => a+b;
exports.subtract = (a,b) => a-b;
exports.multiply = (a,b) => a*b;
exports.divide = (a,b) => a/b;

//used to export whole functions in one line
// module.exports = {add, subtract, multiply, divide}

//there is Another way to export (one line)
exports.x = (a,b) => a+b