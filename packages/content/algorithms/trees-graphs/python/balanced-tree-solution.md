```py
# The depth of the subtree, or -1 when some node in it isn't balanced
def checked_depth(node):
    if node is None:
        return 0
    left = checked_depth(node.left)
    right = checked_depth(node.right)
    if left == -1 or right == -1 or abs(left - right) > 1:
        return -1
    return 1 + max(left, right)


def is_balanced(root):
    return checked_depth(root) != -1
```
