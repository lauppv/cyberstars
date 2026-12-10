def print_zigzag(root):
    if root is None:
        return
    queue = deque([root])
    left_to_right = True
    while queue:
        values = []
        for _ in range(len(queue)):
            node = queue.popleft()
            values.append(str(node.value))
            children = (node.right, node.left) if left_to_right else (node.left, node.right)
            for child in children:
                if child is not None:
                    queue.append(child)
        print(" ".join(values))
        left_to_right = not left_to_right
