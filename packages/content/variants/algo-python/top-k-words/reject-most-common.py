from collections import Counter

counts = Counter(input().split())
k = int(input())
for word, _ in counts.most_common(k):
    print(word)
