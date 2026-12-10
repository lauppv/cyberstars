def deepest_leaf(node):
    if node.left is None and node.right is None:
        return 1
    return 1 + max(deepest_leaf(c) for c in (node.left, node.right) if c is not None)


def nearest_leaf(node):
    if node.left is None and node.right is None:
        return 1
    return 1 + min(nearest_leaf(c) for c in (node.left, node.right) if c is not None)


def is_balanced(root):
    return root is None or deepest_leaf(root) - nearest_leaf(root) <= 1
