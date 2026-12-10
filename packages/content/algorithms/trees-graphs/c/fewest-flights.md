An airline flies between `n` cities, numbered from `0` to `n - 1`. Each flight goes from one city to another, only in that direction. Print the fewest flights you have to take to travel from city `s` to city `t`, `0` when `s` and `t` are the same city, or `-1` if you can't get there.

### How the flights are written

The first line has the number of cities `n` and the number of flights `m`. Then come `m` lines, one flight `u v` each: a flight from city `u` to city `v`. This is a directed graph: each flight is an edge from `u` to `v`, and it works only that way. The last line has `s` and `t`.

```
0 --> 1 --> 2
|           |
v           v
3 --------> 4
```

These are the flights of the examples below:

```
5 5
0 1
1 2
2 4
0 3
3 4
```

The hidden part of the program already reads the flights into the global arrays `adj` and `count`, where `adj[u][0]` to `adj[u][count[u] - 1]` are the cities you can fly to from `u`, then prints what `fewest_flights` returns. You write `fewest_flights`.

### Input

- Line 1: `n` and `m`. There are between 1 and 500 cities and at most 2000 flights.
- The next `m` lines: the flights. No flight goes from a city to itself, and no flight is written twice.
- Last line: `s` and `t`.

### Output

The fewest flights from `s` to `t`, or `-1`.

### Examples

```
Input:
5 5
0 1
1 2
2 4
0 3
3 4
0 4

Output:
2
```

Through `1` and `2` the trip from `0` to `4` takes 3 flights, but through `3` it takes 2.

```
Input:
5 5
0 1
1 2
2 4
0 3
3 4
4 0

Output:
-1
```

No flight leaves `4`, so you can't get back to `0`.

```
Input:
5 5
0 1
1 2
2 4
0 3
3 4
3 3

Output:
0
```

You are already in city `3`.
