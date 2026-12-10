Create a **Point** class that stores a point on a grid as two integers, `x` and `y`. It should have a `distanceTo(Point other)` method that returns the straight-line distance to another point, as a `double`.

The straight-line distance between (x1, y1) and (x2, y2) is the square root of `(x2 - x1)² + (y2 - y1)²`.

Read two points and print two distances between them:

- the straight-line distance
- the taxi distance: how far a taxi drives on a grid of streets, `|x2 - x1| + |y2 - y1|`

### Input

- Line 1: two integers x1 and y1 separated by a space, the first point (-10^4 <= x1, y1 <= 10^4)
- Line 2: two integers x2 and y2 separated by a space, the second point (-10^4 <= x2, y2 <= 10^4)

### Output

- Line 1: the straight-line distance, rounded to 2 decimals (`String.format("%.2f", d)`)
- Line 2: the taxi distance, a whole number

### Examples

```
Input:
0 0
3 4

Output:
5.00
7
```

```
Input:
2 3
7 5

Output:
5.39
7
```

The straight-line distance is the square root of 29, about 5.385, so it is rounded to 5.39.

```
Input:
5 5
5 5

Output:
0.00
0
```

```
Input:
-10000 -10000
10000 10000

Output:
28284.27
40000
```
