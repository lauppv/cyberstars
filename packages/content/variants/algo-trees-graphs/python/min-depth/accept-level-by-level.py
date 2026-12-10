def min_depth(root):
    levels = 0
    level = [root] if root else []
    while level:
        levels += 1
        if any(n.left is None and n.right is None for n in level):
            return levels
        level = [child for n in level for child in (n.left, n.right) if child]
    return levels
