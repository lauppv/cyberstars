from collections import deque

n = int(input())
items = deque(int(x) for x in input().split())
items.rotate(int(input()) % n)
print(*items)
