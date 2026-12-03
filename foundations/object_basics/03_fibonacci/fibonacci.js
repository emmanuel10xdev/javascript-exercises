const fibonacci = function (number) {
  if (typeof number !== "number" || !Number.isFinite(number) || number <= 0) {
    return "OOPS";
  }

  let first = 1;
  let second = 1;

  for (let i = 3; i <= number; i++) {
    let next = first + second;
    first = second;
    second = next;
  }

  return number < 3 ? 1 : second;
};

// Do not edit below this line
module.exports = fibonacci;