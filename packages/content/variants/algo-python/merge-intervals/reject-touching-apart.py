n = int(input())
pairs = sorted([int(x) for x in input().split()] for _ in range(n))
result = []
for lo, hi in pairs:
    if result and lo < result[-1][1]:
        result[-1][1] = max(result[-1][1], hi)
    else:
        result.append([lo, hi])
for lo, hi in result:
    print(lo, hi)
