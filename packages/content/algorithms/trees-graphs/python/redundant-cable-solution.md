```py
# cables[i] is the cable on line i, a pair [u, v].
def extra_cable(cables):
    # group[v] leads to the tower that stands for v's group
    group = list(range(len(cables)))

    def find(v):
        while group[v] != v:
            v = group[v]
        return v

    for i in range(len(cables)):
        a = find(cables[i][0])
        b = find(cables[i][1])
        # both ends already linked, so this cable closes the circle
        if a == b:
            return i
        group[a] = b
    return -1
```
