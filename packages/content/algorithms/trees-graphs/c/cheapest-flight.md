An airline flies between `n` cities, numbered from `0` to `n - 1`. Each flight goes from one city to another, only in that direction, and has a price. You want to travel from city `s` to city `t` with at most `k` **stops**. A stop is a city where you land on the way, between `s` and `t`, so a trip with at most `k` stops takes at most `k + 1` flights. Print the lowest total price of such a trip, or `-1` if there is none.

### How the flights are written

The first line has the number of cities `n` and the number of flights `m`. Then come `m` lines, one per flight: `u v p` is a flight from city `u` to city `v` that costs `p`. This is a directed graph: each flight is an edge from `u` to `v`, and it works only that way. The last line has `s`, `t` and `k`.

```
0 --100--> 1 --100--> 2 --100--> 3
|                     ^          ^
+---------250---------+          |
|                                |
+--------------700---------------+
```

These are the flights of the examples below:

```
4 5
0 1 100
1 2 100
2 3 100
0 2 250
0 3 700
```

The hidden part of the program already reads the flights into the global arrays `adj`, `price` and `count`: the flights from `u` go to `adj[u][i]` and cost `price[u][i]`, for `i` from `0` to `count[u] - 1`, then prints what `cheapest_flight` returns. You write `cheapest_flight`.

### Input

- Line 1: `n` and `m`. There are between 2 and 500 cities and at most 2000 flights.
- The next `m` lines: the flights, each `u v p`, where `p` is between 1 and 1000. No flight goes from a city to itself, and no two flights go from the same city to the same city.
- Last line: `s`, `t` and `k`. `s` and `t` are different, and `k` is between 0 and `n - 1`.

### Output

The lowest total price, or `-1`.

### Examples

```
Input:
4 5
0 1 100
1 2 100
2 3 100
0 2 250
0 3 700
0 3 2

Output:
300
```

With 2 stops you can fly `0` to `1` to `2` to `3`, which costs 100 + 100 + 100 = 300.

```
Input:
4 5
0 1 100
1 2 100
2 3 100
0 2 250
0 3 700
0 3 1

Output:
350
```

With only 1 stop the trip through `1` and `2` isn't allowed. The best is `0` to `2` to `3`, for 250 + 100 = 350.

```
Input:
4 5
0 1 100
1 2 100
2 3 100
0 2 250
0 3 700
0 3 0

Output:
700
```

With no stop, only the flight straight from `0` to `3` is left.
