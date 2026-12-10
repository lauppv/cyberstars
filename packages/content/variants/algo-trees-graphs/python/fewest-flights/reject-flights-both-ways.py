from collections import deque

# adj[u] lists the cities you can fly to from u.
def fewest_flights(adj, s, t):
    n = len(adj)
    linked = [[] for u in range(n)]
    for u in range(n):
        for v in adj[u]:
            linked[u].append(v)
            linked[v].append(u)
    flights = [-1] * n
    flights[s] = 0
    queue = deque([s])
    while queue:
        u = queue.popleft()
        for v in linked[u]:
            if flights[v] == -1:
                flights[v] = flights[u] + 1
                queue.append(v)
    return flights[t]
