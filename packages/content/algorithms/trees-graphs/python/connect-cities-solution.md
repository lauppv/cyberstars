```py
import heapq

# adj[u] lists (v, c) pairs: a road between u and v that costs c.
def connect_cities(adj):
    linked = [False] * len(adj)
    total = 0
    heap = [(0, 0)]
    while heap:
        cost, u = heapq.heappop(heap)
        if linked[u]:
            continue
        linked[u] = True
        total += cost
        for v, c in adj[u]:
            if not linked[v]:
                heapq.heappush(heap, (c, v))
    if not all(linked):
        return -1
    return total
```
