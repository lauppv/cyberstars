s = input().strip()
counts = {}
for ch in s:
    counts[ch] = counts.get(ch, 0) + 1
print("".join(ch + str(k) for ch, k in counts.items()))
