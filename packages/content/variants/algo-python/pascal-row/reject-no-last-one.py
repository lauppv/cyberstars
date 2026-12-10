n = int(input())
row = [1]
for _ in range(n - 1):
    row = [1] + [row[i - 1] + row[i] for i in range(1, len(row))]
print(*row)
