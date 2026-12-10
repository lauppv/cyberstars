def right_side_view(root):
    view = []
    node = root
    while node is not None:
        view.append(node.value)
        node = node.right
    return view
