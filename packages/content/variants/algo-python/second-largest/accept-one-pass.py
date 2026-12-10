input()
first = second = None
for x in map(int, input().split()):
    if first is None or x > first:
        if first is not None:
            second = first
        first = x
    elif x < first and (second is None or x > second):
        second = x
print(second)
