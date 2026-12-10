def max_path_sum(root):
    best = root.value

    def gain(node):
        nonlocal best
        if node is None:
            return 0
        through = node.value + gain(node.left) + gain(node.right)
        best = max(best, through)
        return max(0, through)

    gain(root)
    return best
