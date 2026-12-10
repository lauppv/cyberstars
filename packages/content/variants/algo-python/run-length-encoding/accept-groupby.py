from itertools import groupby

text = input().strip()
print("".join(letter + str(len(list(group))) for letter, group in groupby(text)))
