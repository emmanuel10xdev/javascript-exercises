
const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const sum = function (array) {
  let total = 0;

  for (let number of array) {
    total += number;
  }

  return total;
};

const multiply = function (array) {
  let total = 1;

  for (let number of array) {
    total *= number;
  }

  return total;
};

const power = function (base, exponent) {
  return base ** exponent;
};

const factorial = function (number) {
  let result = 1;

  for (let i = number; i > 1; i--) {
    result *= i;
  }

  return result;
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