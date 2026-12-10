```py
n = int(input())

row = [1]

# Build each next row from the one above it, n - 1 times.
step = 1
while step < n:
    next_row = [1]
    i = 1
    while i < len(row):
        next_row.append(row[i - 1] + row[i])
        i = i + 1
    next_row.append(1)
    row = next_row
    step = step + 1

out = ""
i = 0
while i < len(row):
    out = out + str(row[i])
    if i < len(row) - 1:
        out = out + " "
    i = i + 1

print(out)
```
