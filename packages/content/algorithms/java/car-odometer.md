Create a **Car** class with two counters for the kilometers it drives. Both start at 0:

- the **total** counter counts every kilometer the car ever drives
- the **trip** counter counts the kilometers since it was last reset

The class should have:

- `drive(int km)`: adds the kilometers to both counters
- `resetTrip()`: sets the trip counter back to 0. The total counter does not change

The total counter has only 6 digits, like the one in a real car. After `999999` it starts again from `000000`. The trip counter has no such limit.

Read commands and run them on one car. For each `show`, print both counters.

### Input

- Line 1: an integer N, the number of commands (1 <= N <= 2·10^4)
- The next N lines: one command per line:
  - `drive K`: the car drives K kilometers (1 <= K <= 10^5)
  - `reset`: reset the trip counter
  - `show`: print the counters

### Output

- For each `show`: the total counter as 6 digits (with zeros in front), a space, then the trip counter

### Examples

```
Input:
5
drive 100
drive 50
show
reset
show

Output:
000150 150
000150 0
```

```
Input:
12
drive 100000
drive 100000
drive 100000
drive 100000
drive 100000
drive 100000
drive 100000
drive 100000
drive 100000
drive 100000
drive 42
show

Output:
000042 1000042
```

After 1000000 kilometers the total counter starts again from `000000`, so it shows `000042`. The trip counter shows all 1000042 kilometers.

```
Input:
1
show

Output:
000000 0
```

```
Input:
6
drive 7
reset
drive 3
show
reset
show

Output:
000010 3
000010 0
```
