// Calculates the factorial of a whole number (0 or higher)
function factorial(n) {
  let result = 1;

  for (let i = 2; i <= n; i++) {
    result = result * i;
  }

  return result;
}

console.log(factorial(5));


// Checks whether a whole number is prime
function isPrime(n) {
  if (n < 2) {
    return false;
  }

  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}

console.log(isPrime(7));
console.log(isPrime(8));


// Returns the first "terms" numbers of the Fibonacci sequence
function fibonacci(terms) {
  let sequence = [];

  for (let i = 0; i < terms; i++) {
    if (i < 2) {
      sequence.push(i);
    } else {
      sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
  }

  return sequence;
}

console.log(fibonacci(8));