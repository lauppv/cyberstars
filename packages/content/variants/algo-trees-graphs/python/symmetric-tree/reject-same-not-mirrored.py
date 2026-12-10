def same(a, b):
    if a is None and b is None:
        return True
    if a is None or b is None:
        return False
    return a.value == b.value and same(a.left, b.left) and same(a.right, b.right)


def is_symmetric(root):
    return root is None or same(root.left, root.right)
