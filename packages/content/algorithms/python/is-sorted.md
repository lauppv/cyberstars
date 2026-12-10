Given a list of numbers, check whether it is **sorted in ascending order**: every number is greater than or equal to the number before it.

### Input

- Line 1: an integer `n`, the count of numbers (1 <= n <= 2·10^4).
- Line 2: `n` integers separated by spaces, each between -10^9 and 10^9.

### Output

Print `True` if the list is sorted in ascending order, `False` otherwise.

### Examples

```
Input:
5
1 2 2 4 9

Output:
True
```

Two equal numbers next to each other are fine: `2 2` is still in order.

```
Input:
4
3 1 2 5

Output:
False
```

```
Input:
1
7

Output:
True
```

A list with one number is always sorted.

```
Input:
3
2 10 100

Output:
True
```

Compare the numbers, not the text: as text, `"10"` comes before `"2"`, but the number 10 is bigger than 2.
