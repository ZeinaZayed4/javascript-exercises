const add = function (x, y) {
    return x + y;
};

const subtract = function (x, y) {
    return x - y;
};

const sum = function (numbers) {
    return numbers.reduce((val, curr) => val + curr, 0);
};

const multiply = function (numbers) {
    return numbers.reduce((val, curr) => val * curr, 1);
};

const power = function (base, exp) {
    return base ** exp;
};

const factorial = function (num) {
    if (num <= 1) {
        return 1;
    }

    return num * factorial(num - 1);
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
