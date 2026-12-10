from collections import deque

# adj[u] lists the neighbours of vertex u.
def can_split(adj):
    team = [-1] * len(adj)
    team[0] = 0
    queue = deque([0])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if team[v] == -1:
                team[v] = 1 - team[u]
                queue.append(v)
            elif team[v] == team[u]:
                return False
    return True
