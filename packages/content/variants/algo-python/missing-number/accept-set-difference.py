n = int(input())
have = set(map(int, input().split()))
print((set(range(1, n + 1)) - have).pop())
