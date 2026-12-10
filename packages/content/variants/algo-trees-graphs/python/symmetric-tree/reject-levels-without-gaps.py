def is_symmetric(root):
    level = [root] if root is not None else []
    while level:
        values = [n.value for n in level]
        if values != values[::-1]:
            return False
        level = [child for n in level for child in (n.left, n.right) if child is not None]
    return True
