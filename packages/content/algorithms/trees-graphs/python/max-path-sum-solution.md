```py
def max_path_sum(root):
    best = root.value

    # The largest sum of a path that starts at node and goes down, 0 if all are negative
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
```
