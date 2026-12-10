def insert(root, value):
    if root is None:
        return Node(value)
    queue = deque([root])
    while queue:
        node = queue.popleft()
        if node.left is None:
            node.left = Node(value)
            return root
        if node.right is None:
            node.right = Node(value)
            return root
        queue.append(node.left)
        queue.append(node.right)
    return root
