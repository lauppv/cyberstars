Read a matrix and add up each of its rows in parallel: start **one thread per row**. Each thread adds up the numbers of its row and saves the result in its own slot of a shared array `sums`. The main thread waits for all of them with `pthread_join`, then prints the sums in row order.

No mutex is needed here: each thread writes only its own slot, so two threads never change the same memory.

Pass each thread its row number through the last argument of `pthread_create`. Give each thread a variable of its own for it (for example an array `ids`), not one variable that the loop keeps changing: a thread may start after the loop has already moved on.

### Input

- Line 1: two integers `R` and `C` (1 <= R <= 10, 1 <= C <= 1000)
- The next `R` lines: `C` integers each, separated by spaces (-10^6 <= x <= 10^6)

### Output

- `R` lines: the sum of row 1, then the sum of row 2, and so on.

### Examples

```
Input:
3 4
1 2 3 4
5 6 7 8
-1 -1 -1 -1
Output:
10
26
-4
```

```
Input:
2 1
100
-100
Output:
100
-100
```

```
Input:
1 3
0 0 0
Output:
0
```

Use **pthread_create** and **pthread_join** from `pthread.h`.
