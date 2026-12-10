from collections import Counter

counts = Counter(input().split())
k = int(input())
for word in sorted(counts, key=lambda w: (-counts[w], w))[:k]:
    print(word)
