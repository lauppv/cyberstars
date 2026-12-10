nums = [int(x) for x in input().split()]
current = 0
best = 0
for x in nums:
    current = current + x
    if current < 0:
        current = 0
    if current > best:
        best = current
print(best)
