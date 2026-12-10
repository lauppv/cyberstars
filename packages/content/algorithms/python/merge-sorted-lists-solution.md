```py
n = int(input())
first = [int(x) for x in input().split()]
m = int(input())
second = [int(x) for x in input().split()]

# i points to the front of the first list, j to the front of the second.
# At each step we take the smaller front number and move that pointer on.
merged = []
i = 0
j = 0
while i < n and j < m:
    if first[i] <= second[j]:
        merged.append(first[i])
        i = i + 1
    else:
        merged.append(second[j])
        j = j + 1

# One list ran out: what is left of the other one is already sorted.
while i < n:
    merged.append(first[i])
    i = i + 1

while j < m:
    merged.append(second[j])
    j = j + 1

print(" ".join(str(x) for x in merged))
```
