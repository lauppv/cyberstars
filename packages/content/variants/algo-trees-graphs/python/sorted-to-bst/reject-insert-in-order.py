def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        root.left = insert(root.left, value)
    else:
        root.right = insert(root.right, value)
    return root


def sorted_to_bst(values):
    root = None
    for value in values:
        root = insert(root, value)
    return root
