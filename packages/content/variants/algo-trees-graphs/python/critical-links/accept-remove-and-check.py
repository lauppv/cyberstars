from collections import deque


# adj[u] lists the neighbours of vertex u.
def still_linked(adj, u, v):
    # can u reach v without the link u v
    seen = [False] * len(adj)
    seen[u] = True
    queue = deque([u])
    while queue:
        a = queue.popleft()
        for b in adj[a]:
            if a == u and b == v:
                continue
            if b == v:
                return True
            if not seen[b]:
                seen[b] = True
                queue.append(b)
    return False


def critical_links(adj):
    links = []
    for u in range(len(adj)):
        for v in adj[u]:
            if u < v and not still_linked(adj, u, v):
                links.append((u, v))
    return links
