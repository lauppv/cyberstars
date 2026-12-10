A binary tree is **symmetric** when it is its own mirror image: fold it along a straight line going down through the root, and every node lands on a node with the same value. Read a binary tree and print `true` if it is symmetric, `false` if not. An empty tree is symmetric.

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

The hidden part of the program already reads the input and builds the tree out of `struct Node`s with `value`, `left` and `right`, then prints `true` or `false` by what `is_symmetric` returns. You write `is_symmetric`.

### Input

- Line 1: the tree, written as above. The tree has at most 500 nodes, each value between -10^4 and 10^4.

### Output

`true` if the tree is symmetric, `false` otherwise.

### Examples

```
Input:
1 2 2 3 4 4 3

Output:
true
```

The left side, seen in a mirror, is exactly the right side:

```
        1
      /   \
     2     2
    / \   / \
   3   4 4   3
```

```
Input:
1 2 2 null 3 null 3

Output:
false
```

Each level reads the same from both ends, but the shapes don't match. The left `2` has a right child, so in a mirror the right `2` would need a left child, and it has a right one.

```
Input:
2 3 3 4 null null 4

Output:
true
```

The left `3` has a left child `4` and the right `3` has a right child `4`, so each side is the mirror of the other.

```
Input:
null

Output:
true
```

An empty tree is symmetric.
