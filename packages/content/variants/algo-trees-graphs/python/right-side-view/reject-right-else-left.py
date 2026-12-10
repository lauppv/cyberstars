def right_side_view(root):
    view = []
    node = root
    while node is not None:
        view.append(node.value)
        node = node.right if node.right is not None else node.left
    return view
