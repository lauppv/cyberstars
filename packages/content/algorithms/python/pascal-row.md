Print one row of **Pascal's triangle**.

The triangle starts with a row that holds a single `1`. Each next row starts and ends with `1`, and every number between them is the sum of the two numbers just above it:

```
row 1:        1
row 2:       1 1
row 3:      1 2 1
row 4:     1 3 3 1
row 5:    1 4 6 4 1
```

Given `n`, print row `n`.

### Input

- A single integer `n` (1 <= n <= 30).

### Output

The numbers of row `n`, separated by spaces.

### Examples

```
Input:
5

Output:
1 4 6 4 1
```

```
Input:
1

Output:
1
```

Row 1 is just the single `1`.

```
Input:
6

Output:
1 5 10 10 5 1
```

`5` is `1 + 4` and `10` is `4 + 6`, from row 5 above.
