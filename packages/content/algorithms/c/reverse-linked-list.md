Read `N` integers and put them in a **singly linked list**, in the order you read them: each new node goes at the end. Print the list. Then **reverse** the list and print it again.

Make each node with `malloc`. A node has an `int data` field and a `struct Node *next` pointer.

Reverse the list by changing the `next` pointers of its nodes. Don't make new nodes, and don't copy the values into an array. Walk the list with three pointers: `prev` (it starts as `NULL`), `cur` (it starts at the head) and `next`. At each node, save `cur->next` in `next`, point `cur->next` back to `prev`, then move `prev` and `cur` one step forward. When `cur` is `NULL`, `prev` is the new head.

### Input

- First line: an integer `N` (1 <= N <= 2·10^4)
- The next `N` lines: one integer per line (-10^9 <= x <= 10^9)

### Output

- Line 1: the list in the order the numbers were read, space-separated.
- Line 2: the reversed list, space-separated.

### Examples

```
Input:
4
1
2
3
4
Output:
1 2 3 4
4 3 2 1
```

```
Input:
3
7
-5
7
Output:
7 -5 7
7 -5 7
```

```
Input:
1
42
Output:
42
42
```

A list with one node is the same list when reversed.
