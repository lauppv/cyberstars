Read a list of different values in increasing order, build a balanced binary search tree out of them and print it.

### How a tree is written

A tree is written on one line, read level by level and left to right. After a node come two places for its children, left first, and a child that isn't there is written `null`. The `null`s at the very end are left out, and an empty tree is just `null`.

```
        8
      /   \
     4     11
    /     /  \
   2     9    15
```

This tree is written `8 4 11 2 null 9 15`: first `8`, then its children `4` and `11`, then the children of `4` (`2` and none), then those of `11` (`9` and `15`). The children of `2`, `9` and `15` would all be `null` at the end, so they are left out.

In a **binary search tree** every value in a node's left subtree is smaller than the node's own value, every value in its right subtree is larger, and no two values are equal. The tree above is one.

Many binary search trees can hold the same values. Build this one: the middle value of the list is the root, the values before it build the left subtree and the values after it build the right subtree, the same way. When a part has an even number of values, it has two middle values: take the left one. Counting positions from 0, the root of the part from position `lo` to position `hi` is at position `(lo + hi) / 2`, rounded down. This way every node's two subtrees differ in size by at most one node.

The hidden part of the program already reads the input, then prints the tree `sorted_to_bst` returns, written as above. You write `sorted_to_bst`, which gets the values in an array and their count `n`, and returns the root of the tree. The nodes are `struct Node`s with `value`, `left` and `right`: make one with `new_node(value)`, which the hidden part already has.

### Input

- Line 1: `n`, how many values there are, with `1 <= n <= 500`.
- Line 2: `n` different values in increasing order, separated by spaces, each between -10^4 and 10^4.

### Output

The tree on one line, written as above, with the `null`s at the end left out.

### Examples

```
Input:
5
-10 -3 0 5 9

Output:
0 -10 5 null -3 null 9
```

`0` is the middle of the five values. Before it, `-10` and `-3` have two middles, so the left one, `-10`, is their root and `-3` goes to its right. After it, `5` is the root of `5 9` the same way:

```
       0
     /   \
   -10    5
     \     \
     -3     9
```

```
Input:
4
1 2 3 4

Output:
2 1 3 null null null 4
```

Four values have two middles, `2` and `3`, so the left one, `2`, is the root.

```
Input:
1
7

Output:
7
```
