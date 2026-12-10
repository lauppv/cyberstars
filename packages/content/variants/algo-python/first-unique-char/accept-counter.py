from collections import Counter

text = input()
freq = Counter(text)
print(next((i for i, c in enumerate(text) if freq[c] == 1), -1))
