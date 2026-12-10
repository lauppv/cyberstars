```py
s = input().strip()

# We keep a "window" of characters with no repeats: it starts at `start`
# and ends at the current index. For each character we remember the last
# index where we saw it.
last_seen = {}
start = 0
best = 0

i = 0
while i < len(s):
    ch = s[i]

    # If we saw this character inside the window, the window must start
    # right after that old position. We never move `start` back.
    if ch in last_seen and last_seen[ch] >= start:
        start = last_seen[ch] + 1

    last_seen[ch] = i

    length = i - start + 1
    if length > best:
        best = length

    i = i + 1

print(best)
```
