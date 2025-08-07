function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  const mid = Math.floor(arr.length / 2);

  const left = arr.slice(0, mid);
  const right = arr.slice(mid);

  const sortedLeft = mergeSort(left);
  const sortedRight = mergeSort(right);

  return merge(sortedLeft, sortedRight);
}

console.log(mergeSort([3, -2, 9, 10, 4, 8, 4]));

function merge(left, right) {
  let sorted = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      sorted.push(left[i]);
      i++;
    } else {
      sorted.push(right[j]);
      j++;
    }
  }

  while (i < left.length) {
    sorted.push(left[i]);
    i++;
  }

  while (j < right.length) {
    sorted.push(right[j]);
    j++;
  }

  return sorted;
}
