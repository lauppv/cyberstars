```py
# words is the list, sorted the alien way.
def alien_order(words):
    present = [False] * 26
    for word in words:
        for letter in word:
            present[ord(letter) - ord("a")] = True
    # before[x][y] is True when letter x comes before letter y
    before = [[False] * 26 for x in range(26)]
    # waiting[y] counts the letters that still have to come before y
    waiting = [0] * 26
    for i in range(len(words) - 1):
        upper = words[i]
        lower = words[i + 1]
        k = 0
        while k < len(upper) and k < len(lower) and upper[k] == lower[k]:
            k += 1
        if k == len(upper) or k == len(lower):
            # one word is the start of the other, so the shorter one has to be upper
            if len(upper) > len(lower):
                return ""
            continue
        x = ord(upper[k]) - ord("a")
        y = ord(lower[k]) - ord("a")
        if not before[x][y]:
            before[x][y] = True
            waiting[y] += 1
    order = ""
    done = [False] * 26
    while True:
        # the first free letter in English order
        pick = -1
        for x in range(26):
            if present[x] and not done[x] and waiting[x] == 0:
                pick = x
                break
        if pick == -1:
            break
        done[pick] = True
        order += chr(ord("a") + pick)
        for y in range(26):
            if before[pick][y]:
                waiting[y] -= 1
    if len(order) < sum(present):
        return ""
    return order
```
