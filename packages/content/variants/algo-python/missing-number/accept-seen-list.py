n = int(input())
seen = [False] * (n + 1)
for x in input().split():
    seen[int(x)] = True
for k in range(1, n + 1):
    if not seen[k]:
        print(k)
