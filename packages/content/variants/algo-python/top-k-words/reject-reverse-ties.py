words = input().split()
k = int(input())
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
pairs = sorted(((c, w) for w, c in counts.items()), reverse=True)
for c, w in pairs[:k]:
    print(w)
