A **subtree** is a child of a node together with everything below it. Its **depth** is how many nodes its longest path down has, and an empty subtree has depth 0. A binary tree is **balanced** when, at every node, the depths of the left and right subtrees differ by at most 1. Read a binary tree and print `true` if it is balanced, `false` if not. An empty tree is balanced.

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

The hidden part of the program already reads the input and builds the tree out of `struct Node`s with `value`, `left` and `right`, then prints `true` or `false` by what `is_balanced` returns. You write `is_balanced`.

### Input

- Line 1: the tree, written as above. The tree has at most 500 nodes, each value between -10^4 and 10^4.

### Output

`true` if the tree is balanced, `false` otherwise.

### Examples

```
Input:
8 4 11 2 null 9 15

Output:
true
```

At `4` the left subtree has depth 1 and the right one is empty, a difference of 1. At every other node the two subtrees have the same depth.

```
Input:
1 2 3 4 null null 5 6 null null 7

Output:
false
```

At the root both subtrees have depth 3, but at `2` the left subtree has depth 2 and the right one is empty:

```
        1
      /   \
     2     3
    /       \
   4         5
  /           \
 6             7
```

```
Input:
1 null 2 null 3

Output:
false
```

At the root the left subtree is empty and the right one has depth 2.

```
Input:
null

Output:
true
```

An empty tree is balanced.
