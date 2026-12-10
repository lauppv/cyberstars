n = int(input())
acc = 0
for k in range(1, n + 1):
    acc ^= k
for x in input().split():
    acc ^= int(x)
print(acc)
