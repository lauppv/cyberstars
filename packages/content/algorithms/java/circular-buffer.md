Create a **CircularBuffer** class: a buffer that holds at most K values and gives them back oldest first. Store the values in a plain array of size K. Keep the index of the oldest value and the number of values. When an index passes the end of the array, it goes back to 0, so the array is used like a circle. The class should have:

- `write(int value)`: adds the value as the newest one. If the buffer is full, the oldest value is dropped first to make room.
- `read()`: removes the oldest value and returns it

Read commands from stdin and print the result of each `read` and `print` command.

### Input

- Line 1: an integer K, the capacity of the buffer (1 <= K <= 1000)
- Line 2: an integer N, the number of commands (1 <= N <= 2·10^4)
- The next N lines: one command per line. There are at most 100 `print` commands.

Commands:

- `write X`: add X as the newest value (X is any `int` value)
- `read`: remove the oldest value and print it, or print `Empty`
- `print`: print all values from the oldest to the newest, separated by spaces, or print `Empty`

### Output

- One line for each `read` and `print` command

### Examples

```
Input:
3
7
write 1
write 2
write 3
write 4
print
read
print

Output:
2 3 4
2
3 4
```

```
Input:
2
8
read
write 5
read
print
write 6
write 7
write 8
print

Output:
Empty
5
Empty
7 8
```

```
Input:
1
4
write 10
write 20
read
read

Output:
20
Empty
```

With a capacity of 1, every `write` replaces the only value.

```
Input:
3
6
write 1
write 2
read
write 3
write 4
print

Output:
1
2 3 4
```

After `read`, the oldest value is at index 1 of the array. The value `4` goes to index 0, at the start of the array again.
