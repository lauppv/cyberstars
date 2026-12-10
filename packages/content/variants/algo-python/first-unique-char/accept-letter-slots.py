word = input()
slots = [0] * 26
for c in word:
    slots[ord(c) - ord("a")] += 1
result = -1
for idx, c in enumerate(word):
    if slots[ord(c) - ord("a")] == 1:
        result = idx
        break
print(result)
