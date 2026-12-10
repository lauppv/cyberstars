```py
s = input()

# First pass: count how many times each letter appears.
counts = {}
for ch in s:
    if ch in counts:
        counts[ch] = counts[ch] + 1
    else:
        counts[ch] = 1

# Second pass: the first letter with a count of 1 is the answer.
answer = -1
i = 0
while i < len(s):
    if counts[s[i]] == 1:
        answer = i
        break
    i = i + 1

print(answer)
```
