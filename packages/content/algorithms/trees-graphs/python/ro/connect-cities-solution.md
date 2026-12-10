```py
import heapq

# vecini[u] are perechi (v, cost): un drum intre u si v care costa cost.
def leaga_orasele(vecini):
    legat = [False] * len(vecini)
    total = 0
    heap = [(0, 0)]
    while heap:
        c, u = heapq.heappop(heap)
        if legat[u]:
            continue
        legat[u] = True
        total += c
        for v, cost in vecini[u]:
            if not legat[v]:
                heapq.heappush(heap, (cost, v))
    if not all(legat):
        return -1
    return total
```
