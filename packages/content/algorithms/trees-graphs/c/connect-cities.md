A country has `n` cities, numbered from `0` to `n - 1`, and no roads yet. There is a list of roads that could be built, each one between two cities and with a cost. Choose which roads to build so that you can drive from every city to every other city, maybe through other cities. Print the lowest total cost, or `-1` if even all the roads together don't link every city.

### How the roads are written

The first line has the number of cities `n` and the number of roads `m`. Then come `m` lines, one per road: the two cities it joins and what it costs to build. A road works both ways.

```
0 ---3--- 1
|       / |
4     2   2
|   /     |
2 ---2--- 3
```

These roads are written:

```
4 5
0 1 3
1 3 2
0 2 4
2 3 2
1 2 2
```

The hidden part of the program already reads the roads into the global arrays `adj`, `weight` and `count`: the roads at `u` go to `adj[u][i]` and cost `weight[u][i]`, for `i` from `0` to `count[u] - 1`, then prints what `connect_cities` returns. You write `connect_cities`.

### Input

- Line 1: `n` and `m`. There are between 1 and 500 cities and at most 2000 roads.
- The next `m` lines: the roads, each `u v c`, where `c` is between 1 and 1000. No road joins a city to itself, and no two roads join the same two cities.

### Output

The lowest total cost, or `-1`.

### Examples

```
Input:
4 5
0 1 3
1 3 2
0 2 4
2 3 2
1 2 2

Output:
7
```

One way is to build `1 2`, `1 3` and `0 1`, for 2 + 2 + 3 = 7. No cheaper choice links all four cities.

```
Input:
3 1
0 1 5

Output:
-1
```

No road reaches city `2`.

```
Input:
1 0

Output:
0
```

There is only one city, so no road is needed.
