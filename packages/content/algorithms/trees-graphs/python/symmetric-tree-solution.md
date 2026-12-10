```py
# True when tree a is the mirror image of tree b
def mirrors(a, b):
    if a is None and b is None:
        return True
    if a is None or b is None:
        return False
    return a.value == b.value and mirrors(a.left, b.right) and mirrors(a.right, b.left)


def is_symmetric(root):
    return root is None or mirrors(root.left, root.right)
```
