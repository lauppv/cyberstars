```py
def right_side_view(root):
    view = []
    queue = deque([root] if root is not None else [])
    while queue:
        # The last node in the queue is the rightmost on its level
        view.append(queue[-1].value)
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left is not None:
                queue.append(node.left)
            if node.right is not None:
                queue.append(node.right)
    return view
```
