def depth(node):
    if node is None:
        return 0
    return 1 + max(depth(node.left), depth(node.right))


def is_balanced(root):
    return root is None or abs(depth(root.left) - depth(root.right)) <= 1
