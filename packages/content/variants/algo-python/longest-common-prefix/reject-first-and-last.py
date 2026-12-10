input()
words = input().split()
a, b = words[0], words[-1]
k = 0
while k < len(a) and k < len(b) and a[k] == b[k]:
    k += 1
print(a[:k] or "-")
