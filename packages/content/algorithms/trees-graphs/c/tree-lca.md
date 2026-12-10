An **ancestor** of a node is any node on the way from the root down to it, the node itself included. The **lowest common ancestor** of two nodes is the one of their shared ancestors that sits deepest. Read a binary tree and two of its values, and print the value of their lowest common ancestor.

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

This time the tree is not a binary search tree, where smaller values go left and larger ones right. A value tells you nothing about where its node is, so you can't pick a side by comparing values. All values in the tree are different.

The hidden part of the program already reads the input and builds the tree out of `struct Node`s with `value`, `left` and `right`, then prints what `common_ancestor` returns. You write `common_ancestor`, which gets the root and the two values.

### Input

- Line 1: a binary tree, written as above, with 2 to 500 nodes, each value between -10^4 and 10^4. No two values are equal.
- Line 2: two different values `p` and `q`, both in the tree, separated by a space.

### Output

One integer: the value of the lowest common ancestor of `p` and `q`.

### Examples

```
Input:
1 2 3 4 5 6 7 null null 8 9
4 9

Output:
2
```

```
          1
        /   \
       2     3
      / \   / \
     4   5 6   7
        / \
       8   9
```

The way down to `4` and the way down to `9` both pass through `1` and `2`, then part at `2`. Comparing values, as in a binary search tree, would send you right of `1`, away from both.

```
Input:
1 2 3 4 5 6 7 null null 8 9
8 7

Output:
1
```

```
Input:
1 2 3 4 5 6 7 null null 8 9
5 9

Output:
5
```

`5` is an ancestor of `9` and of itself.
