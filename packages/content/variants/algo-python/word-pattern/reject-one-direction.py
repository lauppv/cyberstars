pattern = input()
words = input().split()
ok = len(pattern) == len(words)
word_of = {}
for letter, word in zip(pattern, words):
    if word_of.setdefault(letter, word) != word:
        ok = False
print(ok)
