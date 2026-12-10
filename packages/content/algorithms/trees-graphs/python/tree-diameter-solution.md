```py
def diameter(root):
    best = 0

    # How many nodes the longest path down from node has
    def longest_down(node):
        nonlocal best
        if node is None:
            return 0
        left = longest_down(node.left)
        right = longest_down(node.right)
        best = max(best, left + right)
        return 1 + max(left, right)

    longest_down(root)
    return best
```
