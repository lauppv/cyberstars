# adj[u] lists the people u trusts.
def find_judge(adj):
    n = len(adj)
    score = [0] * n
    for u in range(n):
        for v in adj[u]:
            score[u] -= 1
            score[v] += 1
    for v in range(n):
        if score[v] == n - 1:
            return v
    return -1
