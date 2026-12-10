input()
words = input().split()
ok = True
for i in range(1, len(words)):
    if words[i] < words[i - 1]:
        ok = False
print(ok)
