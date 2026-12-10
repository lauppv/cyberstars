Given a list of numbers, find the **second largest** value: the largest number that is smaller than the maximum.

If the maximum appears more than once, it still counts only once. For `10 10 3 5`, the answer is `5`, not `10`.

### Input

- Line 1: an integer `n`, the count of numbers (2 <= n <= 2·10^4).
- Line 2: `n` integers separated by spaces, each between -10^9 and 10^9. The list has at least two different values.

### Output

The second largest value in the list.

### Examples

```
Input:
5
4 9 2 7 5

Output:
7
```

```
Input:
4
10 10 3 5

Output:
5
```

```
Input:
3
-1 -5 -3

Output:
-3
```

The numbers can all be negative, so don't start from `0`.

```
Input:
3
3 9 3

Output:
3
```

The second largest value can appear more than once too.
