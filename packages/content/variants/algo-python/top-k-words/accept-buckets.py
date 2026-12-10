def top_words(words, k):
    freq = {}
    for w in words:
        freq[w] = freq.get(w, 0) + 1
    buckets = {}
    for w, c in freq.items():
        buckets.setdefault(c, []).append(w)
    result = []
    for c in range(max(buckets), 0, -1):
        result.extend(sorted(buckets.get(c, [])))
    return result[:k]


words = input().split()
print("\n".join(top_words(words, int(input()))))
