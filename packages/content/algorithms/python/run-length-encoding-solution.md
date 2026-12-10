```py
s = input().strip()

# We walk through the string and count how long the current run is.
# When the letter changes, the run is over: we save it and start a new one.
pieces = []
current = s[0]
count = 1

i = 1
while i < len(s):
    if s[i] == current:
        count = count + 1
    else:
        pieces.append(current + str(count))
        current = s[i]
        count = 1
    i = i + 1

# The last run has no letter after it, so we save it here.
pieces.append(current + str(count))

print("".join(pieces))
```
