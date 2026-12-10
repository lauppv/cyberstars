def max_path_sum(root):
    best = 0

    def gain(node):
        nonlocal best
        if node is None:
            return 0
        left = gain(node.left)
        right = gain(node.right)
        best = max(best, node.value + left + right)
        return max(0, node.value + max(left, right))

    gain(root)
    return best
