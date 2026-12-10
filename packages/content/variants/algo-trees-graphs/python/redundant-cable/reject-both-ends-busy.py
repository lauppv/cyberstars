# cables[i] is the cable on line i, a pair [u, v].
def extra_cable(cables):
    n = len(cables)
    degree = [0] * n
    for u, v in cables:
        degree[u] += 1
        degree[v] += 1
    # a cable whose towers both have another cable looks like a circle cable
    for i in range(n - 1, -1, -1):
        u, v = cables[i]
        if degree[u] >= 2 and degree[v] >= 2:
            return i
    return -1
