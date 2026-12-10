Create a **Time** class that stores a time of day as hours and minutes. It should have:

- `addMinutes(int minutes)`: moves the time forward by that many minutes
- `toString()`: returns the time as `HH:MM`, with two digits for the hours and two for the minutes

A day has 24 hours, so after `23:59` the time is `00:00` again.

Read a starting time and a list of minutes to add. After each addition, print the new time.

### Input

- Line 1: two integers H and M separated by a space, the starting time (0 <= H <= 23, 0 <= M <= 59)
- Line 2: an integer N, the number of additions (1 <= N <= 1000)
- The next N lines: one integer K per line, the minutes to add (0 <= K <= 10^5)

### Output

- N lines: the time after each addition, as `HH:MM`

### Examples

```
Input:
9 30
3
15
45
120

Output:
09:45
10:30
12:30
```

```
Input:
23 50
2
15
1440

Output:
00:05
00:05
```

1440 minutes is one whole day, so the time does not change.

```
Input:
0 0
1
0

Output:
00:00
```

```
Input:
12 0
1
100000

Output:
22:40
```

100000 minutes is 69 whole days, 10 hours and 40 minutes. Only the 10 hours and 40 minutes change the time.
