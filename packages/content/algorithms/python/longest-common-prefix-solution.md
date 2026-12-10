```py
n = int(input())
words = input().split()

# We start with the first word as the prefix.
# Each next word can only make it shorter: we cut it until the word starts with it.
prefix = words[0]

i = 1
while i < n:
    word = words[i]

    length = 0
    while length < len(prefix) and length < len(word) and prefix[length] == word[length]:
        length = length + 1

    prefix = prefix[:length]
    i = i + 1

if prefix == "":
    print("-")
else:
    print(prefix)
```
