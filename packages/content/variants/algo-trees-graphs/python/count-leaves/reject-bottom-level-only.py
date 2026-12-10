def count_leaves(root):
    count = 0
    level = [root] if root is not None else []
    while level:
        count = len(level)
        level = [child for n in level for child in (n.left, n.right) if child is not None]
    return count
