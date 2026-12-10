def common_start(a, b):
    k = 0
    while k < len(a) and k < len(b) and a[k] == b[k]:
        k += 1
    return a[:k]


input()
words = input().split()
answer = common_start(min(words), max(words))
print(answer if answer else "-")
