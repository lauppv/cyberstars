A **deque** (say "deck") is a list where you can add and remove values at both ends: the front and the back. Build one as a **doubly linked list**:

- a **Node** class with three fields: `value`, `prev` (the node before it) and `next` (the node after it)
- a **LinkedDeque** class that keeps the first node (`head`) and the last node (`tail`), with the methods `addFirst`, `addLast`, `removeFirst` and `removeLast`

Because every node knows the node before it, `removeLast` can step back from `tail` without walking the whole list. Every method only changes a few links.

Do not use a Java collection (`ArrayList`, `ArrayDeque`, `LinkedList` and the like) to hold the values.

### Input

- Line 1: an integer N, the number of commands (1 <= N <= 2·10^4)
- The next N lines: one command per line, in one of these forms:
  - `addFirst X`: add X at the front
  - `addLast X`: add X at the back
  - `removeFirst`: remove the value at the front and print it
  - `removeLast`: remove the value at the back and print it
  - `print`: print all the values from front to back
- X is any `int` value
- There are at most 100 `print` commands

### Output

- For each `removeFirst` and `removeLast`: the removed value, or `Empty` if the deque is empty
- For each `print`: the values from front to back separated by spaces, or `Empty` if the deque is empty

### Examples

```
Input:
7
addLast 1
addLast 2
addFirst 0
print
removeLast
removeFirst
print

Output:
0 1 2
2
0
1
```

```
Input:
3
removeFirst
removeLast
print

Output:
Empty
Empty
Empty
```

```
Input:
5
addLast 1
removeFirst
addLast 2
addFirst 3
print

Output:
1
3 2
```

When the last value leaves, both `head` and `tail` must become empty (`null`). Otherwise the next value is linked to a node that is no longer in the deque.

```
Input:
4
addFirst -2147483648
addLast 2147483647
removeLast
removeLast

Output:
2147483647
-2147483648
```
