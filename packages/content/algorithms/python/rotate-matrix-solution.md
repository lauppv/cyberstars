```py
n = int(input())

# Read n rows, each with n numbers.
matrix = []
i = 0
while i < n:
    parts = input().split()
    row = []
    j = 0
    while j < n:
        row.append(int(parts[j]))
        j = j + 1
    matrix.append(row)
    i = i + 1

# Row r of the result is column r of the matrix, read from bottom to top.
# So the cell at row r, column c takes matrix[n - 1 - c][r].
r = 0
while r < n:
    line = ""
    c = 0
    while c < n:
        line = line + str(matrix[n - 1 - c][r])
        if c < n - 1:
            line = line + " "
        c = c + 1
    print(line)
    r = r + 1
```
