```py
def from_traversals(preorder, inorder):
    if not preorder:
        return None
    node = Node(preorder[0])
    # The values before the root in the inorder make up the left subtree
    k = inorder.index(preorder[0])
    node.left = from_traversals(preorder[1:k + 1], inorder[:k])
    node.right = from_traversals(preorder[k + 1:], inorder[k + 1:])
    return node
```
