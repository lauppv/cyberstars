def from_traversals(preorder, inorder):
    position = {value: i for i, value in enumerate(inorder)}
    next_index = 0

    # Builds the subtree of inorder[lo..hi], taking roots from the preorder in turn
    def build(lo, hi):
        nonlocal next_index
        if lo > hi:
            return None
        node = Node(preorder[next_index])
        next_index += 1
        k = position[node.value]
        node.left = build(lo, k - 1)
        node.right = build(k + 1, hi)
        return node

    return build(0, len(inorder) - 1)
