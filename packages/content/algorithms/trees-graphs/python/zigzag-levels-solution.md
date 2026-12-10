```py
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
            if node.left is not None:
                queue.append(node.left)
            if node.right is not None:
                queue.append(node.right)
        if not left_to_right:
            values.reverse()
        print(" ".join(values))
        left_to_right = not left_to_right
```
