def common_ancestor(root, p, q):
    # Every value's parent, found level by level
    parent = {root.value: None}
    queue = deque([root])
    while queue:
        node = queue.popleft()
        for child in (node.left, node.right):
            if child is not None:
                parent[child.value] = node.value
                queue.append(child)
    above_p = set()
    while p is not None:
        above_p.add(p)
        p = parent[p]
    while q not in above_p:
        q = parent[q]
    return q
