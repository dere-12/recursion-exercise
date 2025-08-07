// Using iteration

function fibs(n) {
  let fibArr = [];

  if (n <= 0) {
    console.log("n must be > 0");
    return fibArr;
  }

  for (let i = 0; i < n; i++) {
    if (i == 0 || i == 1) {
      fibArr.push(i);
    } else {
      fibArr.push(fibArr[i - 2] + fibArr[i - 1]);
    }
  }

  return fibArr;
}
console.log(fibs(8));
