```py
# Builds the tree of values[lo..hi]
def build(values, lo, hi):
    if lo > hi:
        return None
    mid = (lo + hi) // 2
    node = Node(values[mid])
    node.left = build(values, lo, mid - 1)
    node.right = build(values, mid + 1, hi)
    return node


def sorted_to_bst(values):
    return build(values, 0, len(values) - 1)
```
