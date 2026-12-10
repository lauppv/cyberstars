input()
values = set(int(x) for x in input().split())
top = None
for v in values:
    if top is None or v > top:
        top = v
values.remove(top)
best = None
for v in values:
    if best is None or v > best:
        best = v
print(best)
