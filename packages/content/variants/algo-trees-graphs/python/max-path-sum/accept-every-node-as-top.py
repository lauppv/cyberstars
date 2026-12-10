def down(node):
    if node is None:
        return 0
    return max(0, node.value + max(down(node.left), down(node.right)))


def max_path_sum(root):
    best = root.value
    stack = [root]
    while stack:
        node = stack.pop()
        best = max(best, node.value + down(node.left) + down(node.right))
        stack += [child for child in (node.left, node.right) if child is not None]
    return best
