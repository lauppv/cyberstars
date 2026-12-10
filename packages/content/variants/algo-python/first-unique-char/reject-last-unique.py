s = input()
counts = {}
for ch in s:
    counts[ch] = counts.get(ch, 0) + 1
answer = -1
for i in range(len(s)):
    if counts[s[i]] == 1:
        answer = i
print(answer)
