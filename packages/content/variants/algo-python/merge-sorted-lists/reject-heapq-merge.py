import heapq

input()
a = [int(x) for x in input().split()]
input()
b = [int(x) for x in input().split()]
out = []
for x in heapq.merge(a, b):
    out.append(str(x))
print(" ".join(out))
