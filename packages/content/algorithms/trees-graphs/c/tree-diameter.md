An **edge** is the link between a node and one of its children. A **path** goes from one node to another along edges, using each node at most once. The **diameter** of a tree is how many edges its longest path has, and that path doesn't have to pass through the root. Read a binary tree and print its diameter.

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

The hidden part of the program already reads the input and builds the tree out of `struct Node`s with `value`, `left` and `right`, then prints what `diameter` returns. You write `diameter`.

### Input

- Line 1: the tree, written as above. The tree has between 1 and 500 nodes, each value between -10^4 and 10^4.

### Output

One integer: the diameter of the tree.

### Examples

```
Input:
8 4 11 2 null 9 15

Output:
4
```

The path `2`, `4`, `8`, `11`, `9` has 4 edges, and so does the one that ends at `15`.

```
Input:
1 2 null 3 4 5 null null 6

Output:
4
```

The longest path, `5`, `3`, `2`, `4`, `6`, doesn't pass through the root. A path through the root has at most 3 edges:

```
        1
       /
      2
     / \
    3   4
   /     \
  5       6
```

```
Input:
42

Output:
0
```

A lone node has no edges.
