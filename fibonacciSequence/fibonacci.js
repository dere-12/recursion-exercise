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
// console.log(fibs(8));

// Using recursion

function fibsRec(n) {
  console.log("This was printed recursively");

  if (n <= 0) {
    console.log("n must be > 0");
    return [];
  }

  if (n == 1) {
    return [0];
  }

  if (n == 2) {
    return [0, 1];
  }

  let fibArr = fibsRec(n - 1);
  fibArr.push(fibArr[fibArr.length - 2] + fibArr[fibArr.length - 1]);

  return fibArr;
}

console.log(fibsRec(8));
