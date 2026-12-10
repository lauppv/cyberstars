def depth(node):
    if node is None:
        return 0
    return 1 + max(depth(node.left), depth(node.right))


def diameter(root):
    best = 0
    stack = [root]
    while stack:
        node = stack.pop()
        best = max(best, depth(node.left) + depth(node.right))
        stack += [child for child in (node.left, node.right) if child is not None]
    return best
