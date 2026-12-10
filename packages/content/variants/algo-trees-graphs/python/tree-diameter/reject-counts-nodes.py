def diameter(root):
    best = 0

    def longest_down(node):
        nonlocal best
        if node is None:
            return 0
        left = longest_down(node.left)
        right = longest_down(node.right)
        best = max(best, left + right + 1)
        return 1 + max(left, right)

    longest_down(root)
    return best
