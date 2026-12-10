import heapq

# adj[u] lists (v, c) pairs: a road between u and v that costs c.
def connect_cities(adj):
    n = len(adj)
    dist = [-1] * n
    road = [0] * n
    dist[0] = 0
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, c in adj[u]:
            if dist[v] == -1 or d + c < dist[v]:
                dist[v] = d + c
                road[v] = c
                heapq.heappush(heap, (dist[v], v))
    if -1 in dist:
        return -1
    return sum(road)
