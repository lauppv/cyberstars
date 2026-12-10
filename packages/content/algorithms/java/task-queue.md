Create a **Task** class with a name and a priority, and a **TaskQueue** class that holds the tasks waiting to be done. The task with the highest priority is always done first. If two tasks have the same priority, the one added first is done first. `TaskQueue` should have:

- `addTask(String name, int priority)`: adds a new task
- `nextTask()`: removes the next task to do and returns it

Read commands from stdin and print the result of each `next` and `size` command.

### Input

- Line 1: an integer N, the number of commands (1 <= N <= 2·10^4)
- The next N lines: one command per line

Commands:

- `add NAME P`: add a task with the name NAME and the priority P. NAME has 1 to 20 English letters (1 <= P <= 100). Print nothing.
- `next`: remove the next task and print its name, or print `Empty` if no task is waiting
- `size`: print the number of tasks that are waiting

### Output

- One line for each `next` and `size` command

### Examples

```
Input:
8
add write 2
add test 5
add deploy 5
next
next
size
next
next

Output:
test
deploy
1
write
Empty
```

```
Input:
5
add email 1
size
next
size
next

Output:
1
email
0
Empty
```

```
Input:
7
add cook 3
add clean 3
add shop 3
next
add rest 4
next
next

Output:
cook
rest
clean
```

`rest` was added last, but its priority is the highest, so it goes before `clean` and `shop`.

```
Input:
6
add low 1
add high 100
add middle 50
next
next
next

Output:
high
middle
low
```
