Create a **MinStack** class: a stack that can also tell you its smallest value. It should have:

- `push(int value)`: puts the value on top of the stack
- `pop()`: removes the top value and returns it
- `min()`: returns the smallest value in the stack, without removing it

`min` must not look through the whole stack each time, because the stack can be very big. Keep the smallest values as you go: when you push a value, you already know the smallest value below it.

Read commands from stdin and print the result of each `pop` and `min` command. If the stack is empty, print `Empty`.

### Input

- Line 1: an integer N, the number of commands (1 <= N <= 10^5)
- The next N lines: one command per line

Commands:

- `push X`: put X on top of the stack (X is any `int` value)
- `pop`: remove the top value and print it, or print `Empty`
- `min`: print the smallest value in the stack, or print `Empty`

### Output

- One line for each `pop` and `min` command

### Examples

```
Input:
7
push 5
push 3
min
pop
min
pop
min

Output:
3
3
5
5
Empty
```

```
Input:
6
push 2
push 2
push 7
pop
pop
min

Output:
7
2
2
```

The smallest value can be in the stack more than once. After one `2` is removed, the other `2` is still the smallest.

```
Input:
2
pop
min

Output:
Empty
Empty
```

```
Input:
3
push -2147483648
push 2147483647
min

Output:
-2147483648
```
