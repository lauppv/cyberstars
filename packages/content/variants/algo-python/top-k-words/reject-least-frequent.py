words = input().split()
k = int(input())
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
for w in sorted(counts, key=lambda w: (counts[w], w))[:k]:
    print(w)
