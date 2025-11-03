const Compare = {
  LESS_THAN: -1,
  GREATER_THAN: 1
};

const defaultCompare = (a, b) => {
  if (a === b) return 0;
  return a < b ? Compare.LESS_THAN : Compare.GREATER_THAN;
};

let swaps = [];

const partition = (array, left, right, compareFn) => {
  const pivot = array[Math.floor((right + left) / 2)];
  let i = left;
  let j = right;

  while (i <= j) {
    while (compareFn(array[i], pivot) === Compare.LESS_THAN) i++;
    while (compareFn(array[j], pivot) === Compare.GREATER_THAN) j--;

    if (i <= j) {
      [array[i], array[j]] = [array[j], array[i]];
      swaps.push({ firstPosition: i, lastPosition: j });
      i++;
      j--;
    }
  }
  return i;
};

const quick = (array, left, right, compareFn) => {
  let index;
  if (array.length > 1) {
    index = partition(array, left, right, compareFn);
    if (left < index - 1) quick(array, left, index - 1, compareFn);
    if (index < right) quick(array, index, right, compareFn);
  }
  return array;
};

class SortingAlgo {
  bubbleSort(array) {
    const swaps = [];
    for (let i = 0; i < array.length; i++) {
      for (let j = 0; j < array.length - i - 1; j++) {
        if (array[j] > array[j + 1]) {
          [array[j], array[j + 1]] = [array[j + 1], array[j]];
          swaps.push({ firstPosition: j, lastPosition: j + 1 });
        }
      }
    }
    return swaps;
  }

  selectionSort(array) {
    const swaps = [];
    for (let i = 0; i < array.length - 1; i++) {
      let min = i;
      for (let j = i + 1; j < array.length; j++) {
        if (array[j] < array[min]) min = j;
      }
      [array[i], array[min]] = [array[min], array[i]];
      swaps.push({ firstPosition: min, lastPosition: i });
    }
    return swaps;
  }

  insertionSort(array) {
    const swaps = [];
    for (let i = 1; i < array.length; i++) {
      let j = i;
      while (j > 0 && array[j - 1] > array[j]) {
        [array[j], array[j - 1]] = [array[j - 1], array[j]];
        swaps.push({ firstPosition: j, lastPosition: j - 1 });
        j--;
      }
    }
    return swaps;
  }

  quickSort(array, compareFn = defaultCompare) {
    swaps = [];
    quick(array, 0, array.length - 1, compareFn);
    return swaps;
  }
}

export { SortingAlgo };
