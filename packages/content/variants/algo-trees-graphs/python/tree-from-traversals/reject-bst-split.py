def from_traversals(preorder, inorder):
    if not preorder:
        return None
    node = Node(preorder[0])
    node.left = from_traversals([v for v in preorder if v < preorder[0]], inorder)
    node.right = from_traversals([v for v in preorder if v > preorder[0]], inorder)
    return node
