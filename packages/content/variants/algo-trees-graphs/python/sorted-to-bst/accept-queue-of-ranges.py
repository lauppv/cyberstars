def sorted_to_bst(values):
    root = Node(0)
    # Each node waits in the queue with the range of values it stands for
    queue = deque([(root, 0, len(values) - 1)])
    while queue:
        node, lo, hi = queue.popleft()
        mid = (lo + hi) // 2
        node.value = values[mid]
        if lo < mid:
            node.left = Node(0)
            queue.append((node.left, lo, mid - 1))
        if mid < hi:
            node.right = Node(0)
            queue.append((node.right, mid + 1, hi))
    return root
