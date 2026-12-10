The nodes of a binary tree sit on **levels**: the root on the first level, its children on the second, their children on the third, and so on. Stand on the right side of the tree and look at it: on every level you see only the last node, the one furthest to the right. Read a binary tree and print the values you see, from the root down.

### How a tree is written

A tree comes on one line, read level by level and left to right. After a node come two places for its children, left first, and a child that isn't there is written `null`. The `null`s at the very end are left out, and an empty tree is just `null`.

```
        8
      /   \
     4     11
    /     /  \
   2     9    15
```

This tree is written `8 4 11 2 null 9 15`: first `8`, then its children `4` and `11`, then the children of `4` (`2` and none), then those of `11` (`9` and `15`). The children of `2`, `9` and `15` would all be `null` at the end, so they are left out.

The hidden part of the program already reads the input and builds the tree out of `struct Node`s with `value`, `left` and `right`, then prints the values `right_side_view` writes into `view`, on one line. You write `right_side_view`, which fills `view` with the values you see, from the top level to the bottom one, and returns how many it wrote.

### Input

- Line 1: the tree, written as above. The tree has at most 500 nodes, each value between -10^4 and 10^4.

### Output

One line with the last value of every level, from the root down, separated by single spaces. An empty tree prints an empty line.

### Examples

```
Input:
8 4 11 2 null 9 15

Output:
8 11 15
```

```
Input:
1 2 3 4

Output:
1 3 4
```

`4` is the left child of `2`, but nothing else is on its level, so you see it. Following only right children would miss it:

```
      1
     / \
    2   3
   /
  4
```

```
Input:
1 2 null null 5

Output:
1 2 5
```

Every level has one node, so you see all of them.
