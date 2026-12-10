A binary tree can be listed in more than one order. Read two such lists of the same tree, its **preorder** and its **inorder**, build the tree and print it.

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

The **preorder** lists a node first, then its whole left subtree, then its whole right subtree, each subtree again in preorder. The **inorder** lists the whole left subtree first, then the node, then the whole right subtree, each subtree again in inorder. For the tree above, the preorder is `8 4 2 11 9 15` and the inorder is `2 4 8 9 11 15`. When all values are different, these two lists fit only one tree.

The hidden part of the program already reads the input, then prints the tree `from_traversals` returns, written as above. You write `from_traversals`, which gets the two lists as arrays and their length `n`, and returns the root of the tree. The nodes are `struct Node`s with `value`, `left` and `right`: make one with `new_node(value)`, which the hidden part already has.

### Input

- Line 1: `n`, the number of nodes, with `1 <= n <= 500`.
- Line 2: the preorder, `n` values separated by spaces.
- Line 3: the inorder, the same `n` values separated by spaces.

All values are different, each between -10^4 and 10^4.

### Output

The tree on one line, written as above, with the `null`s at the end left out.

### Examples

```
Input:
6
8 4 2 11 9 15
2 4 8 9 11 15

Output:
8 4 11 2 null 9 15
```

The preorder starts with the root, `8`. In the inorder, `2` and `4` come before `8`, so they make up the left subtree, and `9 11 15` the right one. Each part is then built the same way: this is the tree drawn above.

```
Input:
3
1 2 3
3 2 1

Output:
1 2 null 3
```

`2` comes before `1` in the inorder, so it is in the left subtree of `1`. In the same way, `3` is in the left subtree of `2`.

```
Input:
1
5
5

Output:
5
```
