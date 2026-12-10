def depth(node):
    if node is None:
        return 0
    return 1 + max(depth(node.left), depth(node.right))


def is_balanced(root):
    stack = [root] if root is not None else []
    while stack:
        node = stack.pop()
        if abs(depth(node.left) - depth(node.right)) > 1:
            return False
        stack += [child for child in (node.left, node.right) if child is not None]
    return True
