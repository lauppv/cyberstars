def count_leaves(root):
    leaves = 0
    stack = [root] if root is not None else []
    while stack:
        node = stack.pop()
        if node.left is None and node.right is None:
            leaves += 1
        for child in (node.left, node.right):
            if child is not None:
                stack.append(child)
    return leaves
