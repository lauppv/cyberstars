A parent and its child talk both ways. A pipe carries data in one direction only, so they need **two pipes**: `to_child` carries data from the parent to the child, and `to_parent` carries it back.

The parent reads `N` numbers and sends them to the child through `to_child`. The child reads them, adds them up and sends the sum back through `to_parent`. The parent reads the sum and prints it.

Send an `int` as its bytes: `write(fd, &x, sizeof(x))` on one end and `read(fd, &x, sizeof(x))` on the other. The child needs to know how many numbers come, so send `N` first.

Each process closes the pipe ends it doesn't use: the parent keeps only the write end of `to_child` and the read end of `to_parent`, the child the other two.

### Input

- First line: an integer `N` (1 <= N <= 1000)
- The next `N` lines: one integer per line (-10^6 <= x <= 10^6)

### Output

- One line: the sum of the `N` numbers, printed by the parent.

### Examples

```
Input:
3
1
2
3
Output:
6
```

```
Input:
4
10
-20
30
-5
Output:
15
```

```
Input:
1
-7
Output:
-7
```

Use **pipe()** twice, **fork()**, **read()** and **write()** from `unistd.h`, and **wait(NULL)** from `sys/wait.h`.
