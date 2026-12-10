from collections import deque

input()
a = deque(int(x) for x in input().split())
input()
b = deque(int(x) for x in input().split())
out = []
while a or b:
    if not b or (a and a[0] <= b[0]):
        out.append(a.popleft())
    else:
        out.append(b.popleft())
print(*out)
