# adj[u] lists the cities you can fly to from u.
def fewest_flights(adj, s, t):
    seen = [False] * len(adj)
    seen[s] = True
    level = [s]
    flights = 0
    while level:
        if t in level:
            return flights
        next_level = []
        for u in level:
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    next_level.append(v)
        level = next_level
        flights += 1
    return -1
