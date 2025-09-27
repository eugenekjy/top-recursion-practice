function fibonacciIteration(n) {
    const array = [];
    for (let i = 0; i < n; i++) {
        if (i === 0) {
            array.push(0);
        }
        else if (i === 1) {
          array.push(1);
        } else 
        array.push(array[i - 1] + array[i - 2])
    }
    console.log(array);
}

function fibonacciRecursion(n) {
  if (n == 0) return [0]
  if (n == 1) return [0, 1]
  const arr = fib(n - 1)
  return [...arr, arr[n-1] + arr[n-2]]
}