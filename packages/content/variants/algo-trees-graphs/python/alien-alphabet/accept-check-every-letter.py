# words is the list, sorted the alien way.
def alien_order(words):
    letters = sorted(set("".join(words)))
    # pairs (x, y) where letter x comes before letter y
    before = set()
    for i in range(len(words) - 1):
        upper = words[i]
        lower = words[i + 1]
        shorter = min(len(upper), len(lower))
        k = 0
        while k < shorter and upper[k] == lower[k]:
            k += 1
        if k < shorter:
            before.add((upper[k], lower[k]))
        elif len(upper) > len(lower):
            return ""
    order = ""
    left = letters
    while left:
        # a letter is free when no letter left has to come before it
        free = [y for y in left if not any((x, y) in before for x in left)]
        if not free:
            return ""
        order += free[0]
        left = [y for y in left if y != free[0]]
    return order
