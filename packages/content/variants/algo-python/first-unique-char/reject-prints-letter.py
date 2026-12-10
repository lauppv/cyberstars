s = input()
counts = {}
for ch in s:
    counts[ch] = counts.get(ch, 0) + 1
answer = -1
for ch in s:
    if counts[ch] == 1:
        answer = ch
        break
print(answer)
