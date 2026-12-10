def find(node, p, q):
    if node is None:
        return None
    left = find(node.left, p, q)
    right = find(node.right, p, q)
    if left is not None and right is not None:
        return node
    if left is not None:
        return left
    if right is not None:
        return right
    if node.value == p or node.value == q:
        return node
    return None


def common_ancestor(root, p, q):
    return find(root, p, q).value
