import heapq

# adj[u] lists (v, p) pairs: a flight from u to v that costs p.
def cheapest_flight(adj, s, t, k):
    cost = [-1] * len(adj)
    cost[s] = 0
    heap = [(0, s)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > cost[u]:
            continue
        for v, p in adj[u]:
            if cost[v] == -1 or d + p < cost[v]:
                cost[v] = d + p
                heapq.heappush(heap, (cost[v], v))
    return cost[t]
