```py
from collections import deque

# adj[u] lists the cities you can fly to from u.
def fewest_flights(adj, s, t):
    flights = [-1] * len(adj)
    flights[s] = 0
    queue = deque([s])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if flights[v] == -1:
                flights[v] = flights[u] + 1
                queue.append(v)
    return flights[t]
```
