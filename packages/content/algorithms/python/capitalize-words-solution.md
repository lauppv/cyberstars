```py
words = input().split(" ")

# Build each word again: its first letter in uppercase,
# then the rest of its letters in lowercase.
result = []
i = 0
while i < len(words):
    word = words[i]
    result.append(word[0].upper() + word[1:].lower())
    i = i + 1

print(" ".join(result))
```
