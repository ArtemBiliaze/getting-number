const gettingNumber = (n) => {
  if (n < 1) {
    return null;
  }
  if (n === 1) {
    return "1";
  }
  let expression;
  if (n % 3 === 0) {
    expression = gettingNumber(n / 3);
    if (expression !== null) {
      return "(" + expression + "* 3)";
    }
  }
  if (n - 5 >= 1) {
    expression = gettingNumber(n - 5);
    if (expression !== null) {
      return "(" + expression + "+5)";
    }
  }
  return null;
};
console.log(gettingNumber(13));
