def shape(items):
    first = {}
    return [first.setdefault(x, len(first)) for x in items]


letters = list(input())
words = input().split()
print(len(letters) == len(words) and shape(letters) == shape(words))
