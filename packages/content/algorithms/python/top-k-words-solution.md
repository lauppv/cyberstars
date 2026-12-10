```py
words = input().split()
k = int(input())

# Count how many times each word appears.
counts = {}
for word in words:
    if word in counts:
        counts[word] = counts[word] + 1
    else:
        counts[word] = 1

# We sort pairs (-count, word). A larger count gives a smaller -count,
# so it comes first; equal counts are then ordered by the word itself,
# alphabetically. Sorting is not the point here, so we use sort().
pairs = []
for word in counts:
    pairs.append((-counts[word], word))
pairs.sort()

i = 0
while i < k:
    print(pairs[i][1])
    i = i + 1
```
