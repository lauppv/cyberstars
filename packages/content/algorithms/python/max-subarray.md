Given a list of integers, find the **largest sum** of a group of numbers that sit **next to each other** in the list.

The group must hold at least one number. It can also be the whole list.

### Input

- A single line: `n` integers separated by spaces, with 1 <= n <= 3·10^4 and each value between -10^4 and 10^4.

### Output

The largest sum of a non-empty group of neighboring numbers.

### Examples

```
Input:
3 -4 5 -1 2 -6 1

Output:
6
```

The best group is `5 -1 2`. Adding the `-1` is worth it, because the `2` after it brings more back.

```
Input:
-3 -1 -2

Output:
-1
```

When every number is negative, the best you can do is the single largest number. The group can't be empty, so the answer is not `0`.

```
Input:
1 2 3

Output:
6
```

```
Input:
7

Output:
7
```
