def visit(node, depth, view):
    if node is None:
        return
    # Going right first, the first node met on a level is the one you see
    if depth == len(view):
        view.append(node.value)
    visit(node.right, depth + 1, view)
    visit(node.left, depth + 1, view)


def right_side_view(root):
    view = []
    visit(root, 0, view)
    return view
