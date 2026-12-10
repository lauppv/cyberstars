n = int(input())
grid = [input().split() for _ in range(n)]
for row in zip(*grid[::-1]):
    print(" ".join(row))
