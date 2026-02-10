/**
 * Provide 3 unique implementations of the following function in JavaScript.
 * **Input**: `n` - any integer
 * *Assuming this input will always produce a result lesser than `Number.MAX_SAFE_INTEGER`*.
 * **Output**: `return` - summation to `n`, i.e. `sum_to_n(5) === 1 + 2 + 3 + 4 + 5 === 15`.
 */

/**
 * Implementation A: Iterative Approach
 * This is the most straightforward way, using a simple loop.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
var sum_to_n_a = function (n: number): number {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

/**
 * Implementation B: Mathematical Formula (Gauss)
 * Uses the formula for the sum of an arithmetic progression.
 * This is the most efficient approach.
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 */
var sum_to_n_b = function (n: number): number {
  return (n * (n + 1)) / 2;
};

/**
 * Implementation C: Recursive Approach
 * Demonstrates recursive thinking. For larger n, this might hit stack limits,
 * but given the constraints it's a valid demonstration of algorithmic logic.
 * Time Complexity: O(n)
 * Space Complexity: O(n) due to stack depth
 */
var sum_to_n_c = function (n: number): number {
  if (n <= 1) return n;
  return n + sum_to_n_c(n - 1);
};

console.log(sum_to_n_a(10));
console.log(sum_to_n_b(10));
console.log(sum_to_n_c(10));
