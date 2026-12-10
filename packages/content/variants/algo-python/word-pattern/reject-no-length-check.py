pattern = input()
words = input().split()
ok = True
a, b = {}, {}
for letter, word in zip(pattern, words):
    if a.setdefault(letter, word) != word or b.setdefault(word, letter) != letter:
        ok = False
print(ok)
