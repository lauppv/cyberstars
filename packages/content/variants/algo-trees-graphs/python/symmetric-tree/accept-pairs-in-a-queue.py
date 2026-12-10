from collections import deque


def is_symmetric(root):
    if root is None:
        return True
    pairs = deque([(root.left, root.right)])
    while pairs:
        a, b = pairs.popleft()
        if a is None and b is None:
            continue
        if a is None or b is None or a.value != b.value:
            return False
        pairs.append((a.left, b.right))
        pairs.append((a.right, b.left))
    return True
