n = int(input())
m = [[int(x) for x in input().split()] for _ in range(n)]
for layer in range(n // 2):
    first, last = layer, n - 1 - layer
    for k in range(first, last):
        offset = k - first
        top = m[first][k]
        m[first][k] = m[last - offset][first]
        m[last - offset][first] = m[last][last - offset]
        m[last][last - offset] = m[k][last]
        m[k][last] = top
for row in m:
    print(*row)
