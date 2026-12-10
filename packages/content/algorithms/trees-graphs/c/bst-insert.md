Read a binary search tree and a value that isn't in it yet. Add the value to the tree as a new **leaf**, a node with no children, and print the new tree.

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

In a **binary search tree** every value in a node's left subtree is smaller than the node's own value, every value in its right subtree is larger, and no two values are equal. The tree above is one. To look for a value, you start at the root and go left when the value is smaller than the node's, right when it is larger. The new node goes in the empty place where this search ends, so the tree stays a binary search tree.

The hidden part of the program already reads the input and builds the tree out of `struct Node`s with `value`, `left` and `right`, then prints the tree `insert` returns, written the same way. You write `insert`, which gets the root and the value and returns the root of the new tree. Make the new node with `new_node(value)`, which the hidden part already has.

### Input

- Line 1: a binary search tree, written as above, with at most 500 nodes, each value between -10^4 and 10^4. The tree may be empty.
- Line 2: the value to add, between -10^4 and 10^4, not in the tree yet.

### Output

The new tree on one line, written as above, with the `null`s at the end left out.

### Examples

```
Input:
8 4 11 2 null 9 15
5

Output:
8 4 11 2 5 9 15
```

`5` is smaller than `8`, so the search goes left to `4`. It is larger than `4`, and `4` has no right child, so `5` becomes the right child of `4`.

```
Input:
8 4 11 2 null 9 15
10

Output:
8 4 11 2 null 9 15 null null null 10
```

`10` goes right of `8`, then left of `11`, then right of `9`, where there is an empty place:

```
        8
      /   \
     4     11
    /     /  \
   2     9    15
          \
           10
```

```
Input:
null
3

Output:
3
```

In an empty tree the new node becomes the root.
