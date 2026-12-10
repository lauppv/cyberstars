```py
pattern = input()
words = input().split()

follows = True

if len(pattern) != len(words):
    follows = False
else:
    # Two dictionaries check both directions:
    # each letter has one word, and each word has one letter.
    word_of = {}
    letter_of = {}

    i = 0
    while i < len(pattern):
        letter = pattern[i]
        word = words[i]

        if letter in word_of and word_of[letter] != word:
            follows = False
            break
        if word in letter_of and letter_of[word] != letter:
            follows = False
            break

        word_of[letter] = word
        letter_of[word] = letter
        i = i + 1

print(follows)
```
