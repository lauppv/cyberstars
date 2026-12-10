# adj[u] lists the cities you can fly to from u.
def fewest_flights(adj, s, t):
    flights = [-1] * len(adj)
    flights[s] = 0
    stack = [s]
    while stack:
        u = stack.pop()
        for v in adj[u]:
            if flights[v] == -1:
                flights[v] = flights[u] + 1
                stack.append(v)
    return flights[t]
