def print_zigzag(root):
    current = [root] if root is not None else []
    left_to_right = True
    while current:
        values = []
        following = []
        # Popping a stack turns the order around on every level
        while current:
            node = current.pop()
            values.append(str(node.value))
            children = (node.left, node.right) if left_to_right else (node.right, node.left)
            for child in children:
                if child is not None:
                    following.append(child)
        print(" ".join(values))
        current = following
        left_to_right = not left_to_right
