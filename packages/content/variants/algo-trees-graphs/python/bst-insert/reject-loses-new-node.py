def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        insert(root.left, value)
    else:
        insert(root.right, value)
    return root
