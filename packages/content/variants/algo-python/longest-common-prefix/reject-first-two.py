input()
words = input().split()
a = words[0]
b = words[1] if len(words) > 1 else words[0]
k = 0
while k < len(a) and k < len(b) and a[k] == b[k]:
    k += 1
print(a[:k] or "-")
