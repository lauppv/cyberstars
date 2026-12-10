n = int(input())
row = [1]
for k in range(1, n):
    row.append(row[-1] * (n - k) // k)
print(*row)
