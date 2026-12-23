// Finds the biggest number in an array
function findMax(numbers) {
  let max = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }

  return max;
}

// Finds the smallest number in an array
function findMin(numbers) {
  let min = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < min) {
      min = numbers[i];
    }
  }

  return min;
}

console.log(findMax([5, 12, 3, 9]));
console.log(findMin([5, 12, 3, 9]));


// Adds up all the numbers in an array
function sumArray(numbers) {
  let total = 0;

  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }

  return total;
}

console.log(sumArray([5, 12, 3, 9]));


// Keeps only the items that pass the given condition
function filterArray(items, condition) {
  let result = [];

  for (let i = 0; i < items.length; i++) {
    if (condition(items[i])) {
      result.push(items[i]);
    }
  }

  return result;
}

function isEven(number) {
  return number % 2 === 0;
}

console.log(filterArray([1, 2, 3, 4, 5, 6], isEven));